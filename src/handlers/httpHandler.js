'use strict';

// Lambda handler for API Gateway (proxy integration)
exports.handler = async (event) => {
	const requestContext = event.requestContext || {};
	const httpMethod = (requestContext.http && requestContext.http.method) || event.httpMethod || 'GET';
	const rawPath = event.rawPath || event.path || '/';
	const query = event.queryStringParameters || {};

	// Structured log for observability
	console.log(JSON.stringify({
		level: 'info',
		message: 'Incoming request',
		method: httpMethod,
		path: rawPath,
		query
	}));

	if (rawPath.endsWith('/hello')) {
		const name = (query && query.name) ? String(query.name) : 'Misafir';
		const body = `Merhaba ${name}, bu fonksiyon bulutta çalışıyor!`;
		return okText(body);
	}

	if (rawPath.endsWith('/square')) {
		const numberParam = query && query.number;
		const parsed = Number(numberParam);
		if (!Number.isFinite(parsed)) {
			console.warn(JSON.stringify({ level: 'warn', message: 'Invalid number param', numberParam }));
			return badRequest({ message: 'number geçerli bir sayı olmalı' });
		}
		const result = parsed * parsed;
		return okJson({ input: parsed, square: result });
	}

	return notFound({ message: 'Route not found' });
};

function baseHeaders() {
	return {
		'Content-Type': 'application/json; charset=utf-8',
		'Cache-Control': 'no-store'
	};
}

function okJson(obj) {
	return {
		statusCode: 200,
		headers: baseHeaders(),
		body: JSON.stringify(obj)
	};
}

function okText(text) {
	return {
		statusCode: 200,
		headers: { ...baseHeaders(), 'Content-Type': 'text/plain; charset=utf-8' },
		body: text
	};
}

function badRequest(obj) {
	return {
		statusCode: 400,
		headers: baseHeaders(),
		body: JSON.stringify(obj)
	};
}

function notFound(obj) {
	return {
		statusCode: 404,
		headers: baseHeaders(),
		body: JSON.stringify(obj)
	};
}



