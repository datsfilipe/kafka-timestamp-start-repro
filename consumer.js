import { Kafka } from 'kafkajs'

const kafka = new Kafka({ clientId: 'timestamp-consumer', brokers: ['localhost:9092'] })
const topic = 'logs'
const targetTs = Date.parse('2025-01-01T10:00:00Z')

const admin = kafka.admin()
await admin.connect()
const offsetsByTs = await admin.fetchTopicOffsetsByTimestamp(topic, targetTs)
await admin.disconnect()

const consumer = kafka.consumer({ groupId: 'timestamp-consumer-group' })
await consumer.connect()
await consumer.subscribe({ topic, fromBeginning: true })

consumer.on(consumer.events.GROUP_JOIN, async () => {
  for (const p of offsetsByTs) {
    const partition = Number(p.partition)
    const offset = p.offset
    if (offset && offset !== '-1') {
      consumer.seek({ topic, partition, offset })
    }
  }
})

await consumer.run({
  eachMessage: async ({ message }) => {
    console.log(message.value.toString(), message.timestamp)
  },
})
