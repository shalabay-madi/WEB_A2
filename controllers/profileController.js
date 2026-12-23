const profileModel = require('../models/profileModel');

const getProfiles = (req, res) => {
  res.status(200).json(profileModel.getAll());
};

const getProfileById = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const profile = profileModel.getById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
};

const createProfile = (req, res) => {
  const created = profileModel.create(req.body);
  res.status(201).json(created);
};

const updateProfile = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const updated = profileModel.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(updated);
};

const deleteProfile = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const deleted = profileModel.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({ message: 'Profile deleted successfully' });
};

module.exports = {
  getProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};