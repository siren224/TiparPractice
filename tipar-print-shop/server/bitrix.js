import express from "express";
import cors from "cors";

const HOOK = process.env.B24_HOOK;
const app = express();
app.use(cors(), express.json());

async function b24(method, payload) {
  const r = await fetch(`${HOOK}${method}.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await r.json();
  if (data.error) throw new Error(data.error_description || data.error);
  return data.result;
}

app.post("/api/bitrix/lead", async (req, res) => {
  const o = req.body;
  const fields = {
    TITLE: `Заявка №${o.number}: ${o.productName}`,
    NAME: o.client,
    PHONE: [{ VALUE: o.phone, VALUE_TYPE: "WORK" }],
    OPPORTUNITY: o.total,
    COMMENTS: `${o.comment}\nТираж: ${o.quantity}, формат: ${o.format}, бумага: ${o.paper}, срок: ${o.deadline}`,
    SOURCE_ID: "WEB",
  };
  if (o.email) fields.EMAIL = [{ VALUE: o.email, VALUE_TYPE: "WORK" }];
  try {
    res.json({ leadId: await b24("crm.lead.add", { fields }) });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

const STATUS = { new: "NEW", in_progress: "IN_PROCESS", done: "CONVERTED" };
app.post("/api/bitrix/status", async (req, res) => {
  const { leadId, status } = req.body;
  try {
    await b24("crm.lead.update", {
      id: leadId,
      fields: { STATUS_ID: STATUS[status] },
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

app.listen(3002, () => console.log("Bitrix proxy: http://localhost:3002"));
