import sqlite3InitModule, { type Sqlite3Static } from '../sqlite-wasm'

const deleteDBFile = async (file: string) => {
  const dir = await navigator.storage.getDirectory()
  // @ts-ignore
  for await (let name of dir.keys()) {
    if (name === file)
      dir.removeEntry(name)
  }
}
const encryptTemplate = async (sqlite: Sqlite3Static) => {
  await deleteDBFile('db.sqlite')
  const db = new sqlite.oo1.OpfsDb('template.sqlite', 'ct')
  db.exec(`attach database 'db.sqlite' as encrypted key 'key'`)
  db.exec(`select sqlcipher_export('encrypted')`)
  db.exec('detach database encrypted')
  db.close()
}
const importDB = async (sqlite: Sqlite3Static) => {
  const res = await fetch('/template.sqlite', { cache: 'no-cache' })
  if (!res.ok)
    throw new Error(`Fail to fech template.db: ${res.status} - ${res.statusText}`)
  const data = await res.bytes()
  await sqlite.oo1.OpfsDb.importDb('template.sqlite', data)
  encryptTemplate(sqlite)
  await deleteDBFile('template.sqlite')
}

onmessage = async (_) => {
  try {
    const sqlite3 = await sqlite3InitModule({
      print: postMessage,
      printErr: postMessage
    })

    if (sqlite3.oo1.OpfsDb === undefined)
      throw new Error('Opfs is not supported')
    await importDB(sqlite3)
    const db = new sqlite3.oo1.OpfsDb('db.sqlite', 'ct')
    db.exec(`pragma key = 'key'`)
    const data = db.selectObjects('select * from test')
    db.close()
    postMessage(data)
  } catch (err) {
    postMessage((err as Error).message)
  }
}

