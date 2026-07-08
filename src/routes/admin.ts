import { Router } from 'express';
import { exec } from 'child_process';

const router = Router();

router.get('/debug/run', (req, res) => {
  res.send('Debug endpoint disabled for security reasons.');
});

export default router;
