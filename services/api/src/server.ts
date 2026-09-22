import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from 'node:http'

const port = Number(process.env.PORT ?? 3001)

export function requestHandler(
  _request: IncomingMessage,
  response: ServerResponse,
) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (_request.method === 'GET' && _request.url === '/health') {
    response.statusCode = 200
    response.end(JSON.stringify({ status: 'ok', service: 'taxiby-api' }))
    return
  }

  response.statusCode = 404
  response.end(JSON.stringify({ error: 'Not found' }))
}

if (process.env.NODE_ENV !== 'test') {
  createServer(requestHandler).listen(port, () => {
    console.log(`TaxiBy API listening on http://localhost:${port}`)
  })
}
