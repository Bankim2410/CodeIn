import requests

url = "http://localhost:2358/submissions"  # Note: HTTP, not HTTPS
headers = {
    "Content-Type": "application/json",  # No RapidAPI headers needed locally
}
data = {
    "source_code": 'print("Hello, World!")',
    "language_id": 71,  # Python
}

response = requests.post(url, json=data, headers=headers)
print("Response:", response.json())