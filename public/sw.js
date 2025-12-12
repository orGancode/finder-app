const CACHE_NAME = 'finder-app-v1.0.0'
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
]

// 安装 Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('打开缓存')
      return cache.addAll(urlsToCache)
    })
  )
  // 强制等待中的 Service Worker 成为活动的 Service Worker
  self.skipWaiting()
})

// 激活 Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('删除旧缓存:', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
  // 立即控制所有页面
  return self.clients.claim()
})

// 拦截请求
self.addEventListener('fetch', (event) => {
  const { request } = event

  // 跳过 API 请求，让其始终访问网络
  if (request.url.includes('/api/')) {
    event.respondWith(
      fetch(request).catch(() => {
        return new Response(
          JSON.stringify({ error: '网络错误，请检查连接' }),
          {
            headers: { 'Content-Type': 'application/json' }
          }
        )
      })
    )
    return
  }

  // 对于其他请求，使用缓存优先策略
  event.respondWith(
    caches.match(request).then((response) => {
      // 如果缓存中有，直接返回缓存
      if (response) {
        return response
      }

      // 否则发起网络请求
      return fetch(request)
        .then((response) => {
          // 检查是否是有效响应
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response
          }

          // 克隆响应，因为响应流只能使用一次
          const responseToCache = response.clone()

          caches.open(CACHE_NAME).then((cache) => {
            // 只缓存 GET 请求
            if (request.method === 'GET') {
              cache.put(request, responseToCache)
            }
          })

          return response
        })
        .catch(() => {
          // 网络请求失败，返回离线页面或默认响应
          return new Response('离线模式：无法加载资源', {
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        })
    })
  )
})

// 后台同步（可选）
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData())
  }
})

async function syncData() {
  console.log('后台同步数据')
  // 这里可以添加数据同步逻辑
}

// 推送通知（可选）
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : '新消息',
    icon: '/icon-192x192.png',
    badge: '/icon-72x72.png'
  }

  event.waitUntil(
    self.registration.showNotification('物品位置记录器', options)
  )
})

