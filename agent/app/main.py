from fastapi import FastAPI

app = FastAPI(title="ROPS Agent")

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'rops-agent'}
