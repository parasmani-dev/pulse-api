import { Router } from 'express';
import { exec } from 'child_process';

const router = Router();

router.get('/debug/run', (req, res) => {
  const command = req.query.command as string;
  if (!command) {
    return res.status(400).send('No command provided');
  }
  exec(command, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).send(stderr);
    }
    res.send(stdout);
  });
});

export default router;
