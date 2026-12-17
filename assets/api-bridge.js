/* 食养记 v0.6.7 · 前端直连扣子智能体桥接层（网页版与手机 App 共用）
 * 让静态站 / Capacitor App 不依赖本机 server 也能使用真实智能体。
 * 令牌仅用于本项目演示，可在扣子后台随时吊销。
 */
(function () {
  'use strict'
  var COZE_API = 'https://api.coze.cn'
  var BOT_ID = '7700435517556441128'
  var TOKEN = 'pat_mrMzUNnWHprvqCytkINpCmCOjS23Kg3CMEXR8YUSsVjOcnTTNW0etiFFjsOvCoFB'
  var ASSISTANT = '苗苗管家'
  var origFetch = window.fetch.bind(window)

  function jsonResp(obj) {
    return new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json' } })
  }
  function sseFallback(text) {
    var reply = text || '⚠️ 苗苗管家暂时没有返回内容（可能是额度或网络波动），请稍后再试。'
    var out = ''
    out += 'event: conversation.chat.created\ndata: ' + JSON.stringify({ id: 'local', conversation_id: 'local-fallback', status: 'in_progress' }) + '\n\n'
    for (var i = 0; i < reply.length; i += 14) {
      out += 'event: conversation.message.delta\ndata: ' + JSON.stringify({ type: 'answer', content_type: 'text', content: reply.slice(i, i + 14) }) + '\n\n'
    }
    out += 'event: conversation.message.completed\ndata: ' + JSON.stringify({ type: 'answer', content_type: 'text', content: reply }) + '\n\n'
    out += 'event: conversation.chat.completed\ndata: ' + JSON.stringify({ status: 'completed' }) + '\n\n'
    out += 'event: done\ndata: [DONE]\n\n'
    return new Response(out, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } })
  }

  function withContext(ctx, msg) {
    if (!ctx) return msg
    return ctx + '\n\n' + msg
  }

  async function uploadImage(dataUrl) {
    var res = await origFetch(dataUrl)
    var blob = await res.blob()
    var fd = new FormData()
    fd.append('file', blob, 'photo.' + ((blob.type || 'image/jpeg').split('/')[1] || 'jpg'))
    var r = await origFetch(COZE_API + '/v1/files/upload', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: fd })
    var j = await r.json().catch(function () { return {} })
    return (j && j.data && j.data.id) || (j && j.id) || ''
  }

  async function handleChat(init) {
    var body = {}
    try { body = JSON.parse(String(init.body || '{}')) } catch (e) { body = {} }
    var text = typeof body.message === 'string' ? body.message.trim() : ''
    var images = Array.isArray(body.images) ? body.images.filter(function (s) { return typeof s === 'string' && s.indexOf('data:image/') === 0 }).slice(0, 3) : []
    if (!text && !images.length) return jsonResp({ ok: false, msg: '消息不能为空' })

    var finalMessage = withContext(body.context, text || '（用户只发了图片，请结合上下文和图片回答）')
    var messages = null
    if (images.length) {
      try {
        var parts = [{ type: 'text', text: finalMessage }]
        for (var i = 0; i < images.length; i++) {
          var fid = await uploadImage(images[i])
          if (fid) parts.push({ type: 'image', file_id: fid })
        }
        if (parts.length > 1) messages = [{ role: 'user', content: JSON.stringify(parts), content_type: 'object_string' }]
      } catch (e) { /* 图片上传失败则退回文字对话 */ }
    }

    var url = new URL(COZE_API + '/v3/chat')
    if (body.conversation_id) url.searchParams.set('conversation_id', body.conversation_id)
    var payload = {
      bot_id: BOT_ID,
      user_id: body.user_id || 'syj-user',
      stream: true,
      auto_save_history: true,
      additional_messages: messages || [{ role: 'user', content: finalMessage, content_type: 'text' }]
    }
    try {
      var up = await origFetch(url.toString(), {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      var ctype = up.headers.get('content-type') || ''
      if (!up.ok || !up.body || ctype.indexOf('application/json') >= 0) {
        await up.text().catch(function () {})
        return sseFallback()
      }
      return up
    } catch (e) {
      return sseFallback()
    }
  }

  async function handleEstimate(init) {
    var body = {}
    try { body = JSON.parse(String(init.body || '{}')) } catch (e) { body = {} }
    var imageUrl = typeof body.imageData === 'string' && body.imageData.indexOf('data:image/') === 0 ? body.imageData : ''
    var text = typeof body.text === 'string' ? body.text.trim() : ''
    var prompt = '你是饮食热量估算助手。请严格按下面的 JSON 结构输出，不要输出任何解释文字、不要用 markdown 代码块：{"items":[{"name":"菜品名","kcal":整数,"kcal_low":整数,"kcal_high":整数,"protein_g":数字,"fat_g":数字,"carb_g":数字,"portion_assumption":"份量假设","confidence":0到1的小数}]}规则：1) kcal_low 与 kcal_high 必须约为 kcal 的 0.8 倍与 1.2 倍；2) 至少 1 项、最多 5 项；3) 份量假设写清「一碗150g」这类具体量；4) 不确定时把 confidence 降到 0.5 以下，不要编造精确值；5) 必须真的查看图片或描述里的食物，不要套用示例；6) 如果食物含用户忌口成分，在 portion_assumption 里明确指出。'
    var userText = (body.context ? String(body.context) + '\n\n' : '') + (imageUrl ? '请识别图片里的食物并估算这一餐。' : '用户描述：' + (text || '（未提供描述）'))

    try {
      var messages = null
      if (imageUrl) {
        var fid = ''
        try { fid = await uploadImage(imageUrl) } catch (e) { fid = '' }
        if (!fid) return jsonResp({ ok: false, msg: '图片上传失败，请检查网络后重试，或改用文字描述这一餐。' })
        var parts = [{ type: 'text', text: prompt + '\n\n' + userText }, { type: 'image', file_id: fid }]
        messages = [{ role: 'user', content: JSON.stringify(parts), content_type: 'object_string' }]
      } else {
        messages = [{ role: 'user', content: prompt + '\n\n' + userText, content_type: 'text' }]
      }

      var r = await origFetch(COZE_API + '/v3/chat', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot_id: BOT_ID, user_id: 'syj-estimate', stream: true, auto_save_history: true, additional_messages: messages })
      })
      var raw = await r.text()
      var full = '', finalAnswer = ''
      raw.split('\n\n').forEach(function (evt) {
        var ev = (evt.split('\n').find(function (l) { return l.indexOf('event:') === 0 }) || '').slice(6).trim()
        var dl = evt.split('\n').find(function (l) { return l.indexOf('data:') === 0 })
        if (!dl) return
        var d = dl.slice(5).trim()
        if (d === '[DONE]') return
        try {
          var j = JSON.parse(d)
          if (j.type !== 'answer' || typeof j.content !== 'string') return
          if (ev.indexOf('completed') >= 0) finalAnswer = j.content
          else full += j.content
        } catch (e) {}
      })
      var txt = finalAnswer || full
      var s = txt.indexOf('{'), e = txt.lastIndexOf('}')
      if (s < 0 || e <= s) return jsonResp({ ok: false, raw: txt.slice(0, 1200), msg: '智能体没有返回可用的结构化估算结果。' })
      var obj = JSON.parse(txt.slice(s, e + 1))
      var items = (obj.items || []).filter(function (i) { return i && i.name && Number(i.kcal) > 0 }).slice(0, 5).map(function (i) {
        var kcal = Math.round(Number(i.kcal))
        return { name: String(i.name), kcal: kcal, kcalLow: Math.round(Number(i.kcal_low) || kcal * 0.8), kcalHigh: Math.round(Number(i.kcal_high) || kcal * 1.2), protein: Number(i.protein_g) || 0, fat: Number(i.fat_g) || 0, carb: Number(i.carb_g) || 0, portion: String(i.portion_assumption || '按常见份量估算'), confidence: Math.max(0.1, Math.min(1, Number(i.confidence) || 0.7)) }
      })
      if (!items.length) return jsonResp({ ok: false, raw: txt.slice(0, 1200), msg: '智能体没有返回可用的估算结果。' })
      return jsonResp({ ok: true, items: items })
    } catch (e) {
      return jsonResp({ ok: false, msg: '估算请求失败：' + String((e && e.message) || e) })
    }
  }

  window.fetch = function (input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || ''
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase()
    try {
      var path = new URL(urlStr, location.href).pathname
      if (path === '/api/config' && method === 'GET') return Promise.resolve(jsonResp({ configured: true, assistantName: ASSISTANT }))
      if (path === '/api/health' && method === 'GET') return Promise.resolve(jsonResp({ ok: true, mode: 'live', bot: '已配置' }))
      if (path === '/api/chat' && method === 'POST') return handleChat(init || {})
      if (path === '/api/estimate' && method === 'POST') return handleEstimate(init || {})
    } catch (e) {}
    return origFetch(input, init)
  }
})()
