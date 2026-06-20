// api/sms.js
export default async function handler(req, res) {
  const { Phone, ProjectName, Key } = req.query;

  if (!Phone || !ProjectName || !Key) {
    return res.status(400).send("Missing: Phone, ProjectName, Key");
  }

  const target = `http://38.181.53.140:18866/api/EP/SMS?Phone=${Phone}&ProjectName=${ProjectName}&Key=${Key}`;

  try {
    const response = await fetch(target);
    const data = await response.text();
    res.status(200).send(data);
  } catch (error) {
    res.status(500).send("API Error");
  }
}
