export const connectSSE = (url, onMessage) => {
  const source = new EventSource(url)
  source.onmessage = (event) => onMessage(event.data)
  return source
}
