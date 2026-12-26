// Locks lessons for approved students: node tools/lock.js KEYFILE OUTDIR FILE...
// Each NN.js becomes OUTDIR/NN.bin = 12-byte iv + AES-256-GCM(raw deflate(text)). The same text and key always give the
// same file. KEYFILE (32 bytes, base64) is never in this repository; its value is in the database at app/key.
const fs = require('fs'), path = require('path'), z = require('zlib'), c = require('crypto');
const [, , kf, out, ...files] = process.argv, key = Buffer.from(fs.readFileSync(kf, 'utf8').trim(), 'base64');
if (key.length !== 32) throw new Error('key must be 32 bytes');
fs.mkdirSync(out, { recursive: true });
for (const f of files) {
  const t = z.deflateRawSync(fs.readFileSync(f), { level: 9 }), n = path.basename(f, '.js'), iv = c.createHmac('sha256', key).update(n).update(t).digest().subarray(0, 12);
  const e = c.createCipheriv('aes-256-gcm', key, iv); fs.writeFileSync(path.join(out, n + '.bin'), Buffer.concat([iv, e.update(t), e.final(), e.getAuthTag()]));
}
console.log('locked', files.length);
