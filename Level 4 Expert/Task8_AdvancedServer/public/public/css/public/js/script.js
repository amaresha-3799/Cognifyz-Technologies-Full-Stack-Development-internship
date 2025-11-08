const infoBtn = document.getElementById("infoBtn");
const heavyBtn = document.getElementById("heavyBtn");
const sendBtn = document.getElementById("sendBtn");
const output = document.getElementById("output");

infoBtn.addEventListener("click", async () => {
  const res = await fetch("/api/info");
  const data = await res.json();
  output.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
});

heavyBtn.addEventListener("click", async () => {
  output.textContent = "Processing heavy task...";
  const res = await fetch("/api/heavy");
  const data = await res.json();
  output.innerHTML = `<p><b>Source:</b> ${data.source}</p><p>Result: ${data.data}</p>`;
});

sendBtn.addEventListener("click", async () => {
  const to = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  if (!to || !subject) {
    output.textContent = "Please enter both email and subject.";
    return;
  }

  const res = await fetch("/api/sendEmail", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ to, subject }),
  });
  const data = await res.json();
  output.textContent = data.message;
});
