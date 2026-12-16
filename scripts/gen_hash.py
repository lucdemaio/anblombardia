import bcrypt
print(bcrypt.hashpw(b'fanfare12!', bcrypt.gensalt()).decode())