import subprocess

def run_scan(target):
    """Run a simple nmap scan and return the raw XML output as a string.
    Requires `nmap` installed on the host/container where this runs.
    """
    try:
        cmd = ["nmap", "-sV", "-oX", "-", target]
        output = subprocess.check_output(cmd, text=True)
        return {"target": target, "raw_output": output}
    except FileNotFoundError:
        return {"error": "nmap not found on this system."}
    except subprocess.CalledProcessError as e:
        return {"error": f"nmap failed: {e}"}
    except Exception as e:
        return {"error": str(e)}
