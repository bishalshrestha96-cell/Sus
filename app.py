from flask import Flask, render_template

app = Flask(__name__)

# Personalise these details in one place.
HER_NAME = "Susie"
YOUR_NAME = "Hey Susie! 😊

I made a tiny something for you. It's nothing too serious, just a little surprise.

Open it when you get some free time. Hope it makes you smile! 💗"

WELCOME_LINE = "A tiny little corner of the internet, made just for you."
FINAL_MESSAGE = (
    "Susie, I hope this little surprise made you smile. "
    "You have a lovely way of making ordinary moments feel a little brighter. "
    "Keep being wonderfully you. 💗"
)

@app.route("/")
def home():
    return render_template(
        "index.html",
        her_name=HER_NAME,
        your_name=YOUR_NAME,
        welcome_line=WELCOME_LINE,
        final_message=FINAL_MESSAGE,
    )

@app.get("/health")
def health():
    return {"status": "ok"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
