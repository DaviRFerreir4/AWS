import 'dotenv/config';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
  ScanCommand,
} from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({
  region: 'sa-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY_ID,
  },
});
const db = DynamoDBDocumentClient.from(client);
const TABLE = 'test_table_nosql';

async function main() {
  try {
    await db.send(
      new PutCommand({
        TableName: TABLE,
        Item: { name: 'John doe', cellphone: '19995720532', country: 'Brazil' },
      })
    );

    console.log('Item criado!');

    const get = await db.send(
      new GetCommand({
        TableName: TABLE,
        Key: { name: 'John doe' },
      })
    );

    console.log('Item lido!', get.Item);

    await db.send(
      new UpdateCommand({
        TableName: TABLE,
        Key: { name: 'John doe' },
        UpdateExpression: 'set cellphone = :tel',
        ExpressionAttributeValues: { ':tel': '19948325684' },
      })
    );

    console.log('Item atualizado!');

    const all = await db.send(
      new ScanCommand({
        TableName: TABLE,
      })
    );

    console.log('Todos os items:', all.Items);

    await db.send(
      new DeleteCommand({
        TableName: TABLE,
        Key: { name: 'John doe' },
      })
    );

    console.log('Item removido!');
  } catch (error) {
    console.error('Erro:', error.message);
  }
}

main();
