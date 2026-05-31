const CHANNEL_ID = 'debateflow-remote-v1'

export function createRemoteChannel() {
  return new BroadcastChannel(CHANNEL_ID)
}

export function subscribeRemote(handler) {
  const ch = new BroadcastChannel(CHANNEL_ID)
  ch.onmessage = (ev) => {
    if (ev?.data?.type) handler(ev.data)
  }
  return () => ch.close()
}

export function postRemote(message) {
  const ch = new BroadcastChannel(CHANNEL_ID)
  ch.postMessage(message)
  ch.close()
}
