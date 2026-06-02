import axios from "axios";
import qs from "qs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: true,
      message: "Method not supported",
    });
  }

  try {
    const { name, email, phone, message } = req.body;

    // Split full name
    const splitName = name?.trim().split(" ") || [];
    const firstName = splitName[0] || "Website";
    const lastName = splitName.slice(1).join(" ") || "User";

    // STEP 1 - Generate Access Token
    const tokenResponse = await axios.post(
      process.env.SALESFORCE_TOKEN_URL,
      qs.stringify({
        grant_type: "client_credentials",
        client_id: process.env.SALESFORCE_CLIENT_ID,
        client_secret: process.env.SALESFORCE_CLIENT_SECRET,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    console.log("ACCESS TOKEN GENERATED");

    // STEP 2 - Lead Payload
    const payload = {
      FirstName: firstName,
      LastName: lastName,
      Phone: phone,
      Email: email,
      Project__c: "Infinium Altitude",
      Message: message || "Website Lead",
    };

    console.log("SALESFORCE PAYLOAD:", payload);

    // STEP 3 - Create Lead
    const response = await axios.post(
      process.env.SALESFORCE_LEAD_URL,
      payload,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("SALESFORCE RESPONSE:", response.data);

    return res.status(200).json({
      error: false,
      message: "Lead submitted successfully",
      data: response.data,
    });
  } catch (error) {
    console.error(
      "SALESFORCE ERROR:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      error: true,
      message: error.response?.data || "CRM Server Error",
    });
  }
}