import jwt from 'jsonwebtoken'

const KEY = 'trabalho'

export function generateToken(userInfo) {
  if (!userInfo) userInfo = {}; 
  
  if (!userInfo.role)
    userInfo.role = 'user';

  return jwt.sign(userInfo, KEY, { expiresIn: '2d' }) 
}

export function getTokenInfo(req) {
  try {
    let token = req.headers['x-access-token'];

    if (token === undefined)
      token = req.query['x-access-token']

    let signd = jwt.verify(token, KEY);
    return signd;
  }
  catch {
    return null;
  }
}

export function getAuthentication(checkRole = null, throw401 = true) {  
  return (req, resp, next) => {
    try {
      let token = req.headers['x-access-token'];
  
      if (token === undefined)
        token = req.query['x-access-token'];
    
      let signd = jwt.verify(token, KEY);
    
      req.user = signd;
      
      if (checkRole && !checkRole(signd) && signd.role !== 'admin')
        return resp.status(403).end();
    
      next();
    }
    catch (e) {
      if (throw401) {
        resp.status(401).send({ erro: 'Falha na autenticação: Token inválido ou ausente.' });
      }
      else {
        next();
      }
    }
  }
}

