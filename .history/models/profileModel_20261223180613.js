let profiles = [
  {
    id: 1,
    name: 'Madi Example',
    email: 'madi@astanait.edu.kz',
    title: 'Backend Developer',
    bio: 'Second-year Software Engineering student.'
  }
];

let nextId = 2;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === id);

const create = (data) => {
  const newProfile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  profiles.push(newProfile);
  return newProfile;
};

const update = (id, data) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  profiles[index] = {
    id,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  return profiles[index];
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };