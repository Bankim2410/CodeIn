import requests
# Fetch results (replace SUBMISSION_ID with the token from above)
result_url = f"http://localhost:2358/submissions/3cd246cd-9b18-4b7b-a67b-7f1107b84ea7"
headers = {
    "Content-Type": "application/json",
}
response = requests.get(result_url, headers=headers)
print("Result:", response.json())