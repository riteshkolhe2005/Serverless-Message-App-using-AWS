const AWS = require("aws-sdk");

const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
    const { connectionId, routeKey, domainName, stage } = event.requestContext;

    const apigw = new AWS.ApiGatewayManagementApi({
        endpoint: `${domainName}/${stage}`
    });

    // CONNECT
    if (routeKey === "$connect") {
        const username = event.queryStringParameters?.username;

        if (!username) return { statusCode: 400 };

        await dynamo.put({
            TableName: "connections",
            Item: { username, connectionId }
        }).promise();

        return { statusCode: 200 };
    }

    // DISCONNECT
    if (routeKey === "$disconnect") {
        const result = await dynamo.scan({
            TableName: "connections"
        }).promise();

        const user = result.Items.find(u => u.connectionId === connectionId);

        if (user) {
            await dynamo.delete({
                TableName: "connections",
                Key: { username: user.username }
            }).promise();
        }

        return { statusCode: 200 };
    }

    // SEND MESSAGE
    if (routeKey === "sendMessage") {
        const body = JSON.parse(event.body || "{}");
        const { to, message } = body;

        const scan = await dynamo.scan({
            TableName: "connections"
        }).promise();

        const sender = scan.Items.find(u => u.connectionId === connectionId);

        const receiver = await dynamo.get({
            TableName: "connections",
            Key: { username: to }
        }).promise();

        if (receiver.Item) {
            await apigw.postToConnection({
                ConnectionId: receiver.Item.connectionId,
                Data: JSON.stringify({
                    action: "message",
                    from: sender?.username || "unknown",
                    message
                })
            }).promise();
        }

        return { statusCode: 200 };
    }

    return { statusCode: 200 };
};