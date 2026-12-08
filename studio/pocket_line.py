"""Une réplique avec Pocket TTS (venv ptts) : utilisé par tts5.py pour la voix du vieil homme (charles).
usage: /home/claude/ptts/bin/python pocket_line.py <voix pocket> <texte> <sortie.wav>"""
import sys, numpy as np, soundfile as sf, torch, os
from pocket_tts import TTSModel
torch.set_num_threads(os.cpu_count() or 2)
m = TTSModel.load_model(language="french_24l")
a = m.generate_audio(m.get_state_for_audio_prompt(sys.argv[1]), sys.argv[2], copy_state=True)
sf.write(sys.argv[3], a.numpy().astype(np.float32), m.sample_rate)
