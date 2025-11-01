onmessage = (e) => {
  const request = e.data as string
  let responce = `Requested '${request}'`
  postMessage(responce)
}

