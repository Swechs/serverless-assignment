'use strict';

const { handler } = require('./src/handlers/httpHandler');

async function run() {
	const events = [
		{ name: 'hello with name', event: mkEvent('/hello', { name: 'Ali' }) },
		{ name: 'hello default', event: mkEvent('/hello', {}) },
		{ name: 'square ok', event: mkEvent('/square', { number: '9' }) },
		{ name: 'square bad', event: mkEvent('/square', { number: 'abc' }) }
	];

	for (const { name, event } of events) {
		const res = await handler(event);
		console.log('---', name, '---');
		console.log('status:', res.statusCode);
		console.log('headers:', res.headers);
		console.log('body:', res.body);
	}
}

function mkEvent(path, query) {
	return {
		rawPath: path,
		requestContext: { http: { method: 'GET' } },
		queryStringParameters: Object.keys(query || {}).length ? query : null
	};
}

run().catch((e) => {
	console.error(e);
	process.exit(1);
});


