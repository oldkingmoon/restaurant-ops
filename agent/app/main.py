from fastapi import FastAPI

app = FastAPI(title='ROPS Agent', version='0.1.0')


@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'rops-agent'}


@app.get('/version')
def version():
    return {'service': 'rops-agent', 'version': '0.1.0'}
