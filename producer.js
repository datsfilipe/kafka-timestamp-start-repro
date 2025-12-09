import { Kafka } from 'kafkajs'

const kafka = new Kafka({ clientId: 'producer', brokers: ['127.0.0.1:9092'] })
const admin = kafka.admin()
await admin.connect()
await admin.createTopics({ topics: [{ topic: 'logs', numPartitions: 1 }] })
await admin.disconnect()

const producer = kafka.producer()
await producer.connect()

const oldBase = Date.parse('2024-12-31T23:00:00Z')
const newBase = Date.parse('2025-01-01T10:00:00Z')

const msgs = []

for (let i = 0; i < 5; i++) {
  msgs.push({
    value: `OLD ${i}`,
    timestamp: String(oldBase + i * 1000),
  })
}

for (let i = 0; i < 5; i++) {
  msgs.push({
    value: `NEW ${i}`,
    timestamp: String(newBase + i * 1000),
  })
}

await producer.send({ topic: 'logs', messages: msgs })
await producer.disconnect()

console.log('Produced old + new messages')
process.exit(0)
