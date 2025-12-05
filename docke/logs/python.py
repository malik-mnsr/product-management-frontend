import json
import os

def convert_jsonl_to_json(jsonl_file, json_file):
    logs = []
    
    with open(jsonl_file, 'r') as f:
        for line in f:
            if line.strip():
                try:
                    log_entry = json.loads(line)
                    logs.append(log_entry)
                except json.JSONDecodeError as e:
                    print(f"Erreur de parsing ligne: {e}")
    
    # Structure finale
    structured_logs = {
        "resourceLogs": logs
    }
    
    with open(json_file, 'w') as f:
        json.dump(structured_logs, f, indent=2)
    
    print(f"Conversion terminée : {len(logs)} logs convertis")

# Utilisation
convert_jsonl_to_json('./combined-logs.jsonl', './structured-logs.json')
