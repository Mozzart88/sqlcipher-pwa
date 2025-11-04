import sqlite3InitModule from '../sqlite-wasm'

onmessage = async (_) => {
  try {
    const sqlite3 = await sqlite3InitModule({
      print: postMessage,
      printErr: postMessage
    })

    if (sqlite3.oo1.OpfsDb === undefined)
      throw new Error('Opfs is not supported')
    const db = new sqlite3.oo1.OpfsDb('db.sqlite', 'ct')
    db.exec(`pragma key = 'Key'`)
    // db.exec(
    //   'drop table if exists test'
    // )
    // const version = db.selectObject('pragma cipher_version')
    // postMessage(version)
    // db.exec('create table test (id number, value text)')
    // db.exec(`insert into test (id, value) values (1, 'some')`)
    const data = db.selectObjects('select * from test')
    db.close()
    postMessage(data)
  } catch (err) {
    postMessage((err as Error).message)
  }
}

