const vapiService = require('../services/vapiService');

const getDashboardStats = async (req, res) => {
  try {
    // Mock stats for now
    res.json({
      activeCalls: 5,
      totalMinutes: 120,
      totalCost: 15.50
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPhones = async (req, res) => {
  try {
    // const phones = await vapiService.getPhoneNumbers();
    // Mock data for UI dev
    const phones = [
      { id: '1', number: '+1234567890', provider: 'twilio' },
      { id: '2', number: '+1987654321', provider: 'vonage' }
    ];
    res.json(phones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const provisionPhone = async (req, res) => {
  try {
    // const result = await vapiService.buyPhoneNumber(req.body.areaCode);
    const result = { id: '3', number: '+1555555555', provider: 'twilio' };
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadKnowledgeBase = async (req, res) => {
  try {
    // Handle file upload
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    // In a real app, we'd send this to Vapi
    // const result = await vapiService.uploadFile(req.file.buffer, req.file.originalname);
    res.json({ message: 'File uploaded successfully', filename: req.file.originalname });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createAgent = async (req, res) => {
  try {
    // const result = await vapiService.createAssistant(req.body);
    res.json({ id: 'agent-123', ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getPhones,
  provisionPhone,
  uploadKnowledgeBase,
  createAgent
};
