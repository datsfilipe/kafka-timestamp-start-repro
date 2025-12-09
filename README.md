## Kafka Timestamp Start Reproduction

```bash
docker-compose exec kafka bash -c 'kafka-console-consumer --bootstrap-server localhost:9092 --topic logs --from-beginning --property print.timestamp=true --max-messages 20'
```

while it runs, run:

```bash
bun producer.js
```

u'll see:

```bash
CreateTime:1735686000000        OLD 0
CreateTime:1735686001000        OLD 1
CreateTime:1735686002000        OLD 2
CreateTime:1735686003000        OLD 3
CreateTime:1735686004000        OLD 4
CreateTime:1735725600000        NEW 0
CreateTime:1735725601000        NEW 1
CreateTime:1735725602000        NEW 2
CreateTime:1735725603000        NEW 3
CreateTime:1735725604000        NEW 4
```

and then:

```bash
bun consumer.js
# ...
NEW 0 1735725600000
NEW 1 1735725601000
NEW 2 1735725602000
NEW 3 1735725603000
NEW 4 1735725604000
```
