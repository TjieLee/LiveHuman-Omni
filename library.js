window.LIBRARY = {
 "featured": [
  "APP-07-1",
  "EXT-39-2",
  "R06",
  "V01b"
 ],
 "cards": [
  {
   "id": "VMU07",
   "ratio": 1.8,
   "title": [
    "Portrait and Voice Control with Music",
    "单人外观、音色与配乐控制"
   ],
   "desc": [
    "In a courtyard, a woman tells her companion that the peach trees are in bloom and looks up at the flowers.",
    "院子里，女子说了声“桃花开了”，抬眼望向花枝。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMU07.jpg",
   "file": "media/VMU07.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMU07-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      32,
      71,
      67,
      79,
      73,
      65,
      74,
      73,
      52,
      47,
      80,
      69,
      64,
      59,
      74,
      65,
      60,
      56,
      50,
      44,
      68,
      94,
      55,
      54,
      50,
      39,
      30,
      58,
      88,
      61,
      44,
      90,
      70,
      89,
      60,
      73,
      64,
      62,
      56,
      51,
      46,
      42,
      100,
      62,
      46,
      74,
      63,
      52,
      44,
      96,
      60,
      50,
      69,
      72,
      67,
      61,
      82,
      68,
      56,
      71,
      63,
      63,
      40,
      58,
      34,
      36,
      33,
      29,
      21,
      15,
      12,
      9
     ],
     "kind": "audio",
     "src": "inputs/VMU07-a1.wav",
     "role": "music",
     "gain": 2.0654
    },
    {
     "num": 2,
     "seconds": 8.48,
     "wave": [
      93,
      58,
      64,
      28,
      11,
      4,
      4,
      4,
      4,
      4,
      36,
      100,
      87,
      95,
      57,
      70,
      71,
      74,
      81,
      64,
      89,
      91,
      92,
      88,
      54,
      55,
      30,
      9,
      4,
      4,
      4,
      4,
      36,
      98,
      72,
      82,
      71,
      83,
      76,
      62,
      49,
      95,
      50,
      51,
      12,
      4,
      4,
      62,
      85,
      63,
      61,
      70,
      82,
      63,
      78,
      65,
      68,
      57,
      70,
      76,
      46,
      55,
      15,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMU07-a2.wav",
     "role": "voice",
     "gain": 0.5559
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young woman with an elaborate braided updo, golden hair ornaments, dangling earrings and a brightly embroidered orange robe in <Picture 1>.\n<Audio 1> is the instrumental background music reference.\n<Audio 2> is the voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a short new sentence in the voice of <Audio 2>. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Audio 1>: reference - Match the tune, beat, instrumentation and timing of the score.\n<Audio 2>: reference - Use only the gentle airy female timbre of <Audio 2> for the new words of <Subject 1>. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level close-up frames <Subject 1> in a spring courtyard with pink flowering branches and warm red columns behind her. A breeze stirs her hair ornaments. She looks from the blossoms to someone beside the lens. With lips clearly visible, at 00:01.400 <Subject 1> (S1) says in the voice of <Audio 2>, <d>[Chinese] 桃花开了。</d> The lips close at the end of the sentence. She turns her gaze back to the flowers. The camera holds on the face for two quiet seconds.\n\noverall_soundscape:\nClear foreground speech, quiet room tone.\n\nnon_diegetic_music:\nThroughout the shot, a playful cascading melody on crisp plucked Chinese lute strings follows <Audio 1>. The melody remains audible under the voice and continues into the closing pause.",
   "lines": [
    "桃花开了。"
   ],
   "order": 212,
   "people": 1,
   "scene": "",
   "gain": 1.2589
  },
  {
   "id": "W06",
   "ratio": 1.826086956521739,
   "title": [
    "Spanish Speech from Text",
    "文本生成西班牙语喊话"
   ],
   "desc": [
    "As a striped balloon fills with air, a flight instructor in red calls out in Spanish to check that the crew is ready.",
    "条纹热气球缓缓鼓起，穿红色抓绒衣的教练用西语向地勤确认准备情况。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W06.jpg",
   "file": "media/W06.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A documentary chest-up view frames an adult Spanish-speaking flight instructor (S1) with a close beard, a red fleece and aviator glasses pushed up onto his hair. A vast striped hot-air balloon rises in soft focus over the grass behind him. Warm sunrise light falls evenly on his face. The camera holds level.\n\nHe looks up at the balloon, lowers his gaze to the crew in front of him and calls in a confident male Spanish voice, <d>[Spanish] ¡Vamos! ¿Todos listos?</d> His lips meet during the short break between the two phrases. He closes his mouth after the question and nods once as the fabric canopy lifts behind him.\n\noverall_soundscape:\nSoft air across a field, a clear projected voice, then a brief rush of hot air from a burner above the shot.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "¡Vamos! ¿Todos listos?"
   ],
   "order": 64,
   "people": 1,
   "scene": "",
   "gain": 1.0965
  },
  {
   "id": "HVA03",
   "ratio": 2.142857142857143,
   "title": [
    "Dialogue from Two Voice Samples",
    "双音色引导对话生成"
   ],
   "desc": [
    "A woman asks when the last bus leaves. After a pause, the young man beside her tells her they have ten minutes.",
    "女子问末班车几点开。身旁的年轻人想了想，告诉她还有十分钟。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/HVA03.jpg",
   "file": "media/HVA03.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 2.38,
     "wave": [
      4,
      4,
      41,
      63,
      78,
      73,
      47,
      49,
      87,
      98,
      97,
      100,
      95,
      93,
      89,
      89,
      83,
      86,
      60,
      65,
      85,
      91,
      85,
      65,
      69,
      68,
      84,
      67,
      49,
      59,
      70,
      71,
      68,
      62,
      57,
      56,
      58,
      70,
      68,
      64,
      48,
      49,
      36,
      28,
      17,
      13,
      6,
      4,
      4,
      4,
      4,
      26,
      61,
      60,
      66,
      56,
      56,
      89,
      93,
      49,
      73,
      86,
      51,
      93,
      98,
      69,
      64,
      43,
      34,
      31,
      24,
      34
     ],
     "kind": "audio",
     "src": "inputs/HVA03-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.7943
    },
    {
     "num": 2,
     "seconds": 3.84,
     "wave": [
      4,
      4,
      58,
      97,
      77,
      48,
      63,
      62,
      62,
      67,
      32,
      52,
      63,
      65,
      62,
      48,
      52,
      35,
      38,
      62,
      65,
      68,
      47,
      46,
      54,
      42,
      32,
      56,
      61,
      48,
      72,
      38,
      38,
      46,
      58,
      61,
      67,
      49,
      22,
      69,
      64,
      43,
      20,
      13,
      14,
      12,
      66,
      100,
      72,
      74,
      75,
      60,
      64,
      70,
      51,
      57,
      75,
      68,
      71,
      60,
      33,
      52,
      76,
      75,
      49,
      43,
      49,
      37,
      23,
      14,
      10,
      5
     ],
     "kind": "audio",
     "src": "inputs/HVA03-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.0839
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre reference for the traveler in rust on the left (S1).\n<Audio 2> is the voice-timbre reference for the traveler in gray on the right (S2).\n\nsummary:\n[audio reference] Two travelers check how much time is left before the last bus. <Audio 1> guides only the voice of the traveler in rust on the left (S1). <Audio 2> guides only the voice of the traveler in gray on the right (S2).\n\nretention_analysis:\n<Audio 1>: reference - Give the traveler in rust on the left (S1) the low, slightly husky female timbre of <Audio 1>. Generate the new line from the script. Leave out the original words and background sounds.\n<Audio 2>: reference - Give the traveler in gray on the right (S2) the clear, lightly nasal young male timbre of <Audio 2>. Generate the new line from the script. Leave out the original words and background sounds.\n\ndetailed_description:\nA live-action evening scene uses soft overhead lighting and blue reflections in the windows of a small bus station.\n[Shot 1] In a steady chest-up two-shot, a woman with short wavy black hair in a rust coat sits on the left. A younger man with a navy backpack strap across his pale gray jacket sits on the right. They share a row of blue molded seats beside a large window. Through the glass a parked coach is softly out of focus, its amber lights stationary. The two travelers are the only people in view. Their heads are at the same height, both turned just slightly toward the center. Both mouths remain unobstructed.\n\nThe woman looks toward her companion, a small crease forming between her eyebrows. From 0.4 to 2.2 seconds, the traveler in rust on the left (S1) asks briskly in Mandarin with the voice timbre of <Audio 1>, <d>[Mandarin] 末班车几点开？</d> She stops speaking and keeps her lips together. He holds still and listens.\n\nHe lifts his gaze from the lower edge of frame. From 2.8 to 5.0 seconds, the traveler in gray on the right (S2) answers promptly in Mandarin with the voice timbre of <Audio 2>, <d>[Mandarin] 八点半，还有十分钟。</d> He closes his lips on the last word. Her brow relaxes and she nods without speaking.\n\nThe camera holds through the brief silence at the end. Each line comes from the visible movement of just one mouth.\n\noverall_soundscape:\nQuiet room tone. The two voices are clear and close, with a short audible pause between turns.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "末班车几点开？",
    "八点半，还有十分钟。"
   ],
   "order": 168,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4365
  },
  {
   "id": "R16",
   "ratio": 1.8181818181818181,
   "title": [
    "Dance Motion Transfer",
    "单人舞蹈动作迁移"
   ],
   "desc": [
    "A rooftop dance moves to a winter square. The dancer crosses her feet and opens her arms to the music.",
    "屋顶上的舞步转到冬日广场。橙色大衣的舞者交叉迈步，随音乐舒展双臂。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/R16.jpg",
   "file": "media/R16.mp4",
   "family": "RV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/R16-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/R16-v1.jpg",
     "kind": "video",
     "src": "inputs/R16-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with long dark hair, a light knitted pom-pom hat, a cream scarf and an orange coat over a dark printed sweater in <Picture 1>. She follows the sole dancer in <Video 1>.\n<Video 1> is the silent reference for the shot framing, camera movement and timing of the performance.\n\nsummary:\n[reference generation] <Subject 1> performs a short dance on a winter square. <Video 1> provides the footwork and the alternating arm gestures.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the knitted hat, scarf, orange coat and long hair as she steps across and opens her arms.\n<Video 1> (single-shot framing and performance timing): fully_preserved - follow its camera path and action sequence throughout the shot. Cast and surroundings are defined independently.\n\ndetailed_description:\nSnow falls beyond a cleared stone plaza. Pine trees and softly glowing shop windows form the backdrop in the early blue dusk.\n[Shot 1] The fixed wide camera of <Video 1> keeps the full body of <Subject 1> from <Picture 1> at center, with room for both arms to extend. She wears pale trousers and winter boots below her orange coat. Beginning with her hands near her chest, she raises one hand to the side of her head and takes a small crossing step. Her arm extends toward screen left with her palm up as her other hand stays near her scarf. She opens both palms, shifts her weight through a second crossing step and spreads her arms wide at 00:03.300. Her hands dip, swing back out and draw forward together near the end. She finishes balanced with a small bounce and her hands in front of her chest. The shot lasts 5.17 seconds.\n\noverall_soundscape:\nThe soft scuff of boots against dry stone is faint under the music. No dialogue.\n\nnon_diegetic_music:\nAn instrumental swing tune with brushed drums, upright bass and bright piano chords. Two light bell notes punctuate the final gesture.",
   "lines": [],
   "order": 41,
   "people": 1,
   "scene": "high",
   "gain": 0.6457
  },
  {
   "id": "C03",
   "ratio": 1.826086956521739,
   "title": [
    "Portrait-Guided Generation",
    "单人肖像引导生成"
   ],
   "desc": [
    "A girl follows a glowing jellyfish with her eyes and calls someone over to look.",
    "女孩的目光跟着发光的水母向上移动，忍不住喊人来看。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/C03.jpg",
   "file": "media/C03.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/C03-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the girl with dark bangs, a small flower hair clip and a burgundy top with a ruffled collar in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> watches a luminous jellyfish drift upward in a public aquarium. <Picture 1> defines the girl’s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Her facial features, bangs, pale flower clip and ruffled burgundy neckline follow <Picture 1> throughout the shot.\n\ndetailed_description:\nThis is a realistic aquarium portrait with soft cyan light on the glass and a warmer reflected light on the girl’s skin.\n[Shot 1] A close shot from the visitor side of a large curved tank places <Subject 1> on the left in a clear three-quarter view. The small flower clip from <Picture 1> sits above her ear, and the burgundy collar with its pale ruffle is visible below her chin. On the right a translucent white jellyfish floats against deep cobalt water. Its bell is about the size of her cheek in the frame. Fine strands trail below it. A few tiny bubbles rise along the far edge of the tank. The lens looks along the tank wall so the girl’s face and the jellyfish are visible beside each other.\n\nThe jellyfish contracts once and rises slowly into a shaft of brighter blue light. The thin rim of its bell glows. Her eyes follow the motion and widen, and the edge of the light travels across her cheek. She turns her head a little toward the person standing just beside the camera, still watching the tank out of the corner of her eye. <Subject 1> (S1) says with quiet excitement in a light child’s voice, <d>[Chinese] 你看，它会发光！</d> She opens her mouth on the first two syllables, pauses to check that the listener is looking, then finishes the sentence in one clear breath. Her lips round at the end and meet again.\n\nDuring the last second and a half she smiles, tilts her chin and follows the jellyfish upward with her eyes. Its trailing strands drift past the spot where the bell was first visible. The steady camera keeps her cheek, eyes and mouth sharply outlined against the blue throughout the reaction. The bubbles continue to rise as the room becomes quiet again.\n\noverall_soundscape:\nA distant filtration pump gives the room a soft continuous hum. Delicate bubbling is audible near the tank.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你看，它会发光！"
   ],
   "order": 51,
   "people": 1,
   "scene": "",
   "gain": 0.1862
  },
  {
   "id": "NRV-04",
   "ratio": 2.0454545454545454,
   "title": [
    "Two-Person Motion Transfer",
    "双人动作迁移"
   ],
   "desc": [
    "A woman lunges forward across the Go board. Her opponent recoils before answering.",
    "女子突然起身，隔着棋盘追问。对方往后一仰，才开口答话。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/NRV-04.jpg",
   "file": "media/NRV-04.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/NRV-04-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/NRV-04-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/NRV-04-v1.jpg",
     "kind": "video",
     "src": "inputs/NRV-04-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young woman whose appearance comes from <Picture 1>, wearing a pale pink outer robe with white floral patterns over a light blue inner garment, gold drop earrings, and an elaborate gold hairpiece, and whose actions and expressions follow the corresponding performer in <Video 1>.\n<Subject 2> is the young man whose appearance comes from <Picture 2>, wearing layered light grey and pale blue robes with a silver hair crown over his tied dark hair, and whose actions and expressions follow the corresponding performer in <Video 1>.\n<Video 1> is the reference video providing the composition, camera movement, and performance timeline.\n\nsummary:\n[reference generation] Following <Video 1>, the two-shot sequence shows <Subject 1> abruptly rising onto her knees and leaning across a Go board table to confront <Subject 2>, who leans back startled before they exchange brief dialogue.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1], [Shot 2]): fully_preserved - the young woman's appearance from <Picture 1> and her brisk movements and intense expressions from <Video 1> are retained.\n<Subject 2> (appears in [Shot 1], [Shot 2]): fully_preserved - the young man's appearance from <Picture 2> and his startled reaction and subtle head shake from <Video 1> are retained.\n<Video 1> (composition, camera movement, and performance timeline): fully_preserved - the wide opening shot, the 00:01 cut to a closer medium two-shot, and the performance pacing are preserved.\n\ndetailed_description:\nThe target video is in a cinematic historical Chinese drama style with soft, warm indoor lighting and a shallow depth of field.\n[Shot 1] Following the wide, eye-level composition of <Video 1>, the scene opens in an ornate traditional Chinese interior with teal blue wooden paneling, a circular mountain painting, teal cabinets, and flanking multi-branched candelabras with lit candles. <Subject 1> on the left and <Subject 2> on the right sit opposite a low wooden Go board table holding two woven bowls. <Subject 1> wears a pale pink outer robe with white floral patterns over a light blue inner garment, gold drop earrings, and an elaborate gold hairpiece over her dark updo; <Subject 2> wears layered light grey and pale blue robes with a silver hair crown over his tied dark hair. Initially, <Subject 1> faces the camera and suddenly rises onto her knees, swinging her right arm up as her sleeves billow and earrings sway, producing distinct fabric rustling, while <Subject 2> leans over the board placing a white stone.\n[Shot 2] At 00:01.000, following the cut in <Video 1>, the shot transitions to a closer medium two-shot in profile as <Subject 1> (S1) finishes rising and leans sharply forward over the table toward <Subject 2> (S2), planting her hands down out of frame with a soft thud while her earrings swing forward. Startled, <Subject 2> (S2) pulls his torso back slightly, raising his head and eyebrows with widened eyes and a slightly parted mouth to meet her intense, wide-eyed gaze, letting out a brief, quiet breathy sound. <Subject 1> (S1) speaks in a clear, brisk, slightly high-pitched voice with an inquisitive and pressing tone, <d>[Mandarin] 在密室里，公爷就没说要如何处置你？</d> As she speaks, her brow furrows slightly and she holds her forward lean. <Subject 2> (S2) blinks, subtly shakes his head once while maintaining eye contact, and replies softly in a low, calm, even-toned voice, <d>[Mandarin] 没有。</d> Throughout both shots, a light, whimsical instrumental soundtrack plays quietly in the background, featuring plucked strings and soft woodwind notes.\n\noverall_soundscape:\nDistinct fabric rustling and a soft thud accompany the woman's brisk movement and forward lean, followed by a brief, quiet breathy sound from the man in a quiet indoor room.\n\nnon_diegetic_music:\nA light, whimsical instrumental soundtrack featuring plucked strings and soft woodwind notes plays quietly in the background throughout the clip.",
   "lines": [
    "在密室里，公爷就没说要如何处置你？",
    "没有。"
   ],
   "order": 45,
   "people": 2,
   "dialogue": true,
   "scene": "original",
   "gain": 0.263
  },
  {
   "id": "Y22",
   "ratio": 2.625,
   "title": [
    "Text-Guided Recasting",
    "文本指定换角"
   ],
   "desc": [
    "A gray-haired man in a navy coat tells his father he’s almost home. He pauses to listen, then lowers the phone and glances down.",
    "夜色中，穿深蓝大衣的灰发男子告诉父亲自己快到家了。他停下来听了片刻，放下手机，低头看了一眼。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y22.jpg",
   "file": "media/Y22.mp4",
   "family": "TV2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y22-v1.jpg",
     "kind": "video",
     "src": "inputs/Y22-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a middle-aged man with short salt-and-pepper hair, a dark navy coat and a gray wool scarf. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A man reassures his father on the phone before hanging up. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nLow-angle medium close-up in the night street. Preserve the amber leaves at left, lamp at right, tall building and narrow vertical strip of pink neon.\n[Shot 1] <Subject 1>, a middle-aged man with short salt-and-pepper hair, a dark navy coat and a gray wool scarf, is in the center. He holds a phone to his ear and looks up the street. Starting near 00:00.400 <Subject 1> (S1) speaks in a low, slightly breathless male voice, <d>[Chinese] 爸，您先去睡吧，我已经到楼下了，马上就到家。</d> His lips and jaw follow each syllable, closing near 00:04.600. He listens for a moment with a serious expression. Around 00:06.300 he lowers the phone and briefly looks down. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nOne clear nearby male voice against quiet city traffic. A soft rustle at the collar as the phone comes down. The caller at the other end is inaudible.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "爸，您先去睡吧，我已经到楼下了，马上就到家。"
   ],
   "order": 76,
   "people": 1,
   "scene": "original",
   "gain": 0.309
  },
  {
   "id": "V01b",
   "ratio": 2.0416666666666665,
   "title": [
    "Voice Transfer with a Portrait",
    "人像引导的音色迁移"
   ],
   "desc": [
    "A potter studies the blue glaze. He speaks two new lines in the voice supplied by the reference recording.",
    "陶工端详蓝釉，叮嘱徒弟等火退了再开窑。两句新台词沿用参考录音里的男声音色。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/V01b.jpg",
   "file": "media/V01b.mp4",
   "family": "RA2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/V01b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 2.02,
     "wave": [
      4,
      4,
      6,
      52,
      100,
      92,
      87,
      71,
      40,
      39,
      61,
      70,
      57,
      38,
      41,
      46,
      71,
      84,
      47,
      37,
      44,
      57,
      50,
      36,
      27,
      27,
      27,
      25,
      16,
      10,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      12,
      55,
      79,
      94,
      67,
      59,
      74,
      66,
      68,
      43,
      39,
      44,
      70,
      68,
      49,
      44,
      39,
      35,
      33,
      31,
      27,
      32,
      28,
      19,
      11,
      5
     ],
     "kind": "audio",
     "src": "inputs/V01b-a1.wav",
     "role": "voice",
     "gain": 1.0715
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man in a high-collared black tunic with a shaved forehead, a fine moustache and a small goatee. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] A potter studies a blue-glazed bowl and gives an instruction about the kiln. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nThe warm glow of a kiln meets soft blue daylight in a live-action period setting.\n[Shot 1] A steady chest-up shot frames <Subject 1> from <Picture 1> nearly front-on in a ceramics workshop. An orange kiln opening glows over his left shoulder. Rows of pale bisque jars fall out of focus behind him. The rim of a cobalt bowl is visible at the bottom of the frame, well below his chin. He examines the glaze in silence, then raises his eyes toward an apprentice just beside the lens. From about 1.0 to 3.2 seconds, <Subject 1> (S1) says in the low, resonant male timbre referenced from <Audio 1>, <d>[Chinese] 这次的蓝，比上回深。</d> He closes his lips, weighs the color for a moment and gives a small nod. From about 4.3 to 6.9 seconds, <Subject 1> (S1) continues in the same measured voice, <d>[Chinese] 等火退了，再开窑。</d> His mouth opens clearly on the stressed words and closes at the end. The camera holds on his satisfied expression. A soft fire crackle remains behind his voice.\n\noverall_soundscape:\nA low fire crackles softly in the workshop.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这次的蓝，比上回深。",
    "等火退了，再开窑。"
   ],
   "order": 49,
   "people": 1,
   "scene": "",
   "gain": 0.5754
  },
  {
   "id": "Z03",
   "ratio": 2.4,
   "title": [
    "Train Sound Synchronization",
    "列车画面与车轮声同步"
   ],
   "desc": [
    "The wheels clatter as a train clears a rock face. Sunlight returns to the passenger’s face as the valley opens up.",
    "车轮声渐响，窗外的岩壁退去。列车驶进开阔的山谷，阳光重新照在她脸上。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z03.jpg",
   "file": "media/Z03.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 5.728,
     "wave": [
      69,
      73,
      70,
      72,
      75,
      72,
      80,
      79,
      42,
      65,
      42,
      39,
      42,
      37,
      33,
      38,
      37,
      32,
      53,
      66,
      52,
      41,
      39,
      44,
      36,
      55,
      43,
      52,
      74,
      70,
      57,
      63,
      66,
      57,
      63,
      60,
      74,
      80,
      89,
      93,
      79,
      86,
      78,
      72,
      64,
      73,
      100,
      94,
      99,
      98,
      91,
      84,
      81,
      83,
      83,
      81,
      86,
      82,
      85,
      90,
      80,
      67,
      77,
      90,
      86,
      90,
      99,
      80,
      83,
      88,
      81,
      92
     ],
     "kind": "audio",
     "src": "inputs/Z03-a1.wav",
     "role": "sfx",
     "gain": 1.6032
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the metallic vibration and rush of wheels inside the railway carriage.\n\nsummary:\n[audio reuse] A young woman in a faded blue jacket sits next to the open window of a moving train. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A young woman in a faded blue jacket sits next to the open window of a moving train. The camera is bolted to the interior wall in a medium side view. Late afternoon light alternates with shadow across her face. The steel frame trembles lightly with the initial clatter in <Audio 1>. A dark rock wall glides across the window. As the rolling sound builds again in the second half, the wall gives way to a broad green valley. Loose hair streams behind her and she turns her eyes to the horizon. She remains silent.\n\noverall_soundscape:\nThe low rush and rhythmic wheel noise in <Audio 1> are heard from inside the carriage.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 95,
   "people": 1,
   "scene": "",
   "gain": 1.4962
  },
  {
   "id": "F-01",
   "ratio": 1.826086956521739,
   "title": [
    "Dual-Person Pose Control",
    "双人独立姿态控制"
   ],
   "desc": [
    "Two pose sequences guide the women separately. The woman in pink reaches for the wall while her companion keeps moving.",
    "两路骨架分别控制两位女子。粉衣女子伸手触墙，同伴继续向前。"
   ],
   "type": "pose",
   "groups": [
    "pose"
   ],
   "poster": "posters/F-01.jpg",
   "file": "media/F-01.mp4",
   "family": "RV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/F-01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/F-01-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/F-01-v1.jpg",
     "kind": "video",
     "src": "inputs/F-01-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/F-01-v2.jpg",
     "kind": "video",
     "src": "inputs/F-01-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the woman with long straight dark hair in a sheer white outer robe over white layers. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera tracks backward as <Subject 1> and <Subject 2> hurry side by side along a stone-walled corridor. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash, using <Picture 1> as the visual reference. Follow <Video 1> for walking briskly with her left forearm raised near the other woman's sleeve.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman with long straight dark hair in a sheer white outer robe over white layers, using <Picture 2> as the visual reference. Follow <Video 2> for hurrying beside the woman in pink as the long white layers move.\n\ndetailed_description:\nSoft, cool cinematic lighting gives the corridor high clarity and moderate contrast.\n[Shot 1] In a medium-full tracking shot at eye level, two young women in flowing traditional Chinese garments hurry side by side down a stone-walled corridor, moving from right to left as the camera tracks backward ahead of them. <Subject 1> on the left has dark hair tied back with side-swept bangs and wears a layered robe that transitions from pale pink at the crossover bodice and long sleeves to deep crimson down the skirt, secured with a red waist ribbon. <Subject 2> on the right has long, straight black hair with the top section gathered in a dark hairpiece, and wears a sheer white outer robe over a solid white inner garment with a crossover collar. The corridor features rectangular gray stone blocks framed by tan wooden pillars and horizontal beams, a gray tiled floor with curved patterns, and ornate bronze wall sconces holding thick yellow-white candles with flickering flames. The lighting is soft and cool, creating a tense, cinematic atmosphere with high clarity and moderate contrast.\n\nAt the start of the clip, both women walk briskly forward while looking ahead and slightly to the left with furrowed brows, wide eyes, and slightly parted lips. The woman in pink holds her left forearm up near the right sleeve of the woman in white, keeping them close together as their long skirts and sheer sleeves billow behind them. As they round a corner formed by a square stone-and-wood pillar on the left, the woman in pink reaches out with her right hand and places her palm and fingers lightly against the wooden trim of the pillar, steadying herself while peering cautiously into the space ahead. Both women slow their pace and come to a near stop beside the pillar, where a bronze sconce holding a lit candle is mounted at head height. The woman in white lets her arms hang loosely by her sides as her robes settle, maintaining a tense, watchful gaze toward the left alongside her companion. Throughout the entire clip, suspenseful instrumental background music plays continuously, characterized by a steady, pulsing rhythmic beat and high-pitched plucked string notes over sustained, low atmospheric tones, with no dialogue or footsteps audible.\n\noverall_soundscape:\nNo footsteps are audible.\n\nnon_diegetic_music:\nSuspenseful instrumental music with a pulsing beat and high plucked strings over low sustained tones.",
   "lines": [],
   "gain": 0.507,
   "order": 1,
   "people": 2,
   "scene": ""
  },
  {
   "id": "VMT08b",
   "ratio": 1.8,
   "title": [
    "Two-Speaker Dialogue with Music",
    "双人音色与配乐控制"
   ],
   "desc": [
    "Outside the cinema, a woman turns to ask when the film starts. Her companion answers, “Nine sharp.”",
    "影院外，女子转头问几点开场，身旁的男子回答“九点整”。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMT08b.jpg",
   "file": "media/VMT08b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMT08b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/VMT08b-i2.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      72,
      96,
      98,
      83,
      80,
      79,
      80,
      87,
      85,
      95,
      96,
      81,
      77,
      85,
      80,
      81,
      77,
      98,
      100,
      93,
      80,
      75,
      78,
      89,
      93,
      96,
      93,
      96,
      80,
      82,
      80,
      82,
      75,
      81,
      95,
      98,
      94,
      78,
      70,
      71,
      90,
      80,
      94,
      96,
      69,
      75,
      80,
      81,
      79,
      77,
      92,
      93,
      92,
      79,
      51,
      44,
      38,
      29,
      28,
      21,
      18,
      13,
      12,
      10,
      6,
      5,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMT08b-a1.wav",
     "role": "music",
     "gain": 1.0351
    },
    {
     "num": 2,
     "seconds": 7.12,
     "wave": [
      56,
      81,
      71,
      62,
      23,
      6,
      4,
      9,
      9,
      5,
      4,
      4,
      64,
      100,
      99,
      89,
      62,
      71,
      64,
      70,
      73,
      64,
      79,
      88,
      86,
      84,
      76,
      43,
      54,
      38,
      13,
      4,
      4,
      4,
      4,
      21,
      88,
      95,
      55,
      81,
      73,
      78,
      67,
      61,
      35,
      80,
      72,
      33,
      29,
      4,
      4,
      4,
      36,
      88,
      71,
      53,
      53,
      79,
      76,
      55,
      31,
      27,
      72,
      72,
      64,
      47,
      44,
      63,
      57,
      46,
      26,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMT08b-a2.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.5754
    },
    {
     "num": 3,
     "seconds": 3.4,
     "wave": [
      4,
      4,
      68,
      89,
      89,
      99,
      91,
      84,
      52,
      61,
      78,
      72,
      68,
      39,
      80,
      80,
      51,
      79,
      66,
      34,
      49,
      51,
      64,
      44,
      60,
      63,
      80,
      66,
      61,
      64,
      82,
      79,
      86,
      92,
      66,
      60,
      48,
      39,
      26,
      18,
      13,
      10,
      9,
      9,
      10,
      10,
      8,
      10,
      8,
      4,
      23,
      64,
      100,
      76,
      60,
      44,
      28,
      47,
      36,
      36,
      34,
      60,
      48,
      44,
      34,
      32,
      34,
      31,
      24,
      19,
      11,
      6
     ],
     "kind": "audio",
     "src": "inputs/VMT08b-a3.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.4454
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young woman with long straight brown hair, small gold earrings, red lipstick and a black halter top in <Picture 1>.\n<Subject 2> is the young man with tousled dark brown hair, a defined jawline and a dark patterned shirt in <Picture 2>.\n<Audio 1> is the instrumental background music reference.\n<Audio 2> is the voice-timbre reference for <Subject 1> (S1).\n<Audio 3> is the voice-timbre reference for <Subject 2> (S2).\n\nsummary:\n[reference generation + audio reference] <Subject 1> on the left and <Subject 2> on the right speak new Mandarin dialogue in the voices of <Audio 2> and <Audio 3> respectively. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 2> throughout the shot.\n<Audio 1>: reference - Match the tune, beat, instrumentation and timing of the score.\n<Audio 2>: reference - Use only the breathy lower-register female timbre of <Audio 2> for the new words of <Subject 1>. The recording provides vocal character only.\n<Audio 3>: reference - Use only the firm lower-register male timbre of <Audio 3> for the new words of <Subject 2>. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A static chest-up two-shot shows <Subject 1>, the woman on the left, and <Subject 2>, the man on the right, on a cinema terrace with blurred magenta and amber lights in the distance. She gives him a questioning glance. At 00:00.800 <Subject 1> (S1) asks in the timbre of <Audio 2>, <d>[Chinese] 几点开场？</d> <Subject 2> listens quietly. After a pause, at 00:03.000 <Subject 2> (S2) replies in the timbre of <Audio 3>, <d>[Chinese] 九点整。</d> <Subject 1> is silent. They exchange a small smile. Both close their mouths.\n\noverall_soundscape:\nClear foreground speech, quiet room tone.\n\nnon_diegetic_music:\nThroughout the shot, a twangy electric guitar riff with a bouncing bass line and a clipped drum beat follows <Audio 1>. The melody remains audible under the voice and continues into the closing pause.",
   "lines": [
    "几点开场？",
    "九点整。"
   ],
   "order": 213,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.881
  },
  {
   "id": "EXT-39-2",
   "ratio": 1.8695652173913044,
   "title": [
    "Motion Transfer with Recorded Speech",
    "动作迁移与对白复用"
   ],
   "desc": [
    "Two new characters follow the gestures in the car. A separate recording supplies the driver’s line.",
    "两位男性复现车内两位女性的手势。驾驶座一侧的台词由独立录音提供。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/EXT-39-2.jpg",
   "file": "media/EXT-39-2.mp4",
   "family": "RVA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/EXT-39-2-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/EXT-39-2-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 4.514,
     "wave": [
      15,
      16,
      15,
      27,
      56,
      42,
      77,
      96,
      87,
      99,
      67,
      71,
      43,
      88,
      78,
      64,
      83,
      65,
      22,
      41,
      52,
      61,
      54,
      56,
      33,
      15,
      26,
      57,
      55,
      52,
      47,
      19,
      42,
      62,
      54,
      49,
      37,
      34,
      60,
      77,
      83,
      89,
      68,
      76,
      56,
      70,
      64,
      73,
      65,
      83,
      67,
      49,
      28,
      10,
      63,
      100,
      48,
      37,
      35,
      65,
      74,
      58,
      39,
      22,
      48,
      61,
      66,
      68,
      64,
      43,
      14,
      4
     ],
     "kind": "audio",
     "src": "inputs/EXT-39-2-a1.wav",
     "role": "speech",
     "gain": 5.7544
    },
    {
     "num": 1,
     "still": "inputs/EXT-39-2-v1.jpg",
     "kind": "video",
     "src": "inputs/EXT-39-2-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man whose appearance comes from <Picture 1>—with spiky brown hair, light facial stubble, a brown leather jacket over an unbuttoned brown-and-tan patterned shirt, and a thin silver necklace—and whose driver-seat posture, hand gestures, and dialogue performance come from <Video 1>.\n<Subject 2> is the younger man whose appearance comes from <Picture 2>—with short, layered brown hair and a dark blue collared shirt—and whose over-the-shoulder posture and listening reactions come from <Video 1>.\n<Video 1> is the reference video providing the background environment, composition, camera movement, and performance timeline.\n<Audio 1> is the reused speech stem track for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reuse] The target video is a stationary over-the-shoulder medium two-shot following <Video 1> inside a convertible car parked on a rural roadside, where <Subject 1> speaks to <Subject 2>. <Audio 1> is reused for <Subject 1>'s English dialogue.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - <Subject 1>'s identity, spiky brown hair, stubble, brown leather jacket, patterned shirt, and silver necklace from <Picture 1>, along with his performance from <Video 1>, are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - <Subject 2>'s identity, short layered brown hair, and dark blue collared shirt from <Picture 2>, along with his listening gestures from <Video 1>, are retained.\n<Video 1> (background environment, composition, camera movement, and performance timeline): fully_preserved - the stationary over-the-shoulder medium two-shot framing and timing of both men's gestures and expressions are retained.\n<Audio 1>: partially_copy - <Audio 1> is copied as the target video's speech layer for Subject 1 while other layers remain separate.\n\ndetailed_description:\nThe target video uses a natural, muted cinematic style with diffused overcast daylight and a shallow depth of field that keeps both men sharp against the softly blurred rural hillside.\n[Shot 1] Following the stationary, over-the-shoulder medium two-shot composition of <Video 1>, two light-skinned men converse inside a stationary convertible car with black leather seats, a black dashboard, and a folded roof mechanism visible at the upper right, parked beside a grassy field, bare trees, and a scrub-covered hillside. In the left foreground, seen from behind his right shoulder and in right profile, is <Subject 2>, the younger man with short, layered brown hair and a dark blue collared shirt. Facing him in the right midground in the driver's seat is <Subject 1> (S1), the older man with spiky brown hair, light facial stubble, a brown leather jacket over an unbuttoned brown-and-tan patterned shirt, and a thin silver necklace. Guided by <Video 1>, <Subject 1> (S1) rests his left arm along the top of the windshield frame while looking directly at <Subject 2> and begins speaking in a low, slightly raspy, conversational American-accented English voice from <Audio 1>, <d>[English] If I'm gonna do this payment plan thing, I need a show of good faith, you know?</d> As he says \"payment plan thing,\" he raises his right hand into the lower right frame, gesturing with an open palm and spread fingers that reveal a wide silver ring on his middle finger. Concurrently, <Subject 2> raises his right hand to his face, briefly turns his head slightly toward the camera while resting his index finger against his lower lip, and then turns back toward <Subject 1> as his hand slides down to stroke his chin. As <Subject 1> says \"good faith,\" he furrows his brow and emphasizes the words with small beats of his raised right hand; while finishing with \"you know?\", he tilts his head downward, raises his eyebrows high, draws his lips into a tight, knowing smirk, and gives a slight nod and shrug while opening his right palm upward. Faint ambient outdoor noise underlies the clear foreground dialogue from <Audio 1> throughout the clip.\n\noverall_soundscape:\nFaint ambient outdoor roadside air underlies the foreground speech throughout the clip.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "If I'm gonna do this payment plan thing, I need a show of good faith, you know?"
   ],
   "gain": 3.8019,
   "order": 0,
   "people": 2,
   "scene": "original"
  },
  {
   "id": "Y08",
   "ratio": 1.7916666666666667,
   "title": [
    "Gaze Transfer from Video",
    "视频引导视线迁移"
   ],
   "desc": [
    "A woman in a quilted collar stands beside a gold paper star. At the sound of a bell, she glances up the street, then lowers her eyes.",
    "穿浅色绗缝领外套的女子站在金色纸星旁。铃声响起，她抬眼望向街边，片刻后又垂下目光。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Y08.jpg",
   "file": "media/Y08.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Y08-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/Y08-v1.jpg",
     "kind": "video",
     "src": "inputs/Y08-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with wavy dark brown hair, small gold hoops and a pale beige coat with a quilted collar from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A passerby glances up beside a glowing paper star. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nA golden paper star fills the left side of the shop window. Vertical wood trim, reflected street lights and soft golden points of light surround the figure slightly right of center. The view is chest-up and nearly stationary.\n[Shot 1] <Subject 1>, a woman with wavy dark brown hair, small gold hoops and a pale beige coat with a quilted collar, is in the center. Her eyes drift down and her chin follows a little. At about 00:02.300 a small bell sounds from the entrance, and she looks up toward the street at frame left. Her shoulders stay relaxed. She holds this sidelong look briefly and turns her gaze down again. The coat and hair follow the small shift of her body near the end. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nDistant traffic on a cold street and one light shop-door bell. No conversation.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 74,
   "people": 1,
   "scene": "original",
   "gain": 0.871
  },
  {
   "id": "N33-01",
   "ratio": 2.6842105263157894,
   "title": [
    "Keyframes with Two Speech Tracks",
    "首尾帧与双轨对白控制"
   ],
   "desc": [
    "Two keyframes frame a conversation at dinner. The woman offers chili before the man asks why she came.",
    "两张图给出首尾构图。右侧女子问要不要辣椒，左侧男子按第二条对白回应。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/N33-01.jpg",
   "file": "media/N33-01.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/N33-01-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/N33-01-i2.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 5.728,
     "wave": [
      4,
      4,
      45,
      95,
      79,
      95,
      100,
      85,
      88,
      80,
      62,
      57,
      32,
      11,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "speakerSide": "right",
     "kind": "audio",
     "src": "inputs/N33-01-a1.wav",
     "role": "speech",
     "gain": 0.5433
    },
    {
     "num": 2,
     "seconds": 5.728,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      34,
      72,
      100,
      91,
      93,
      43,
      25,
      14,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      24,
      69,
      83,
      74,
      73,
      87,
      69,
      44,
      72,
      79,
      57,
      35,
      36,
      40,
      59,
      49,
      23,
      11,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "speakerSide": "left",
     "kind": "audio",
     "src": "inputs/N33-01-a2.wav",
     "role": "speech",
     "gain": 0.8414
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the first frame of [Shot 1], serving as the exact opening-frame reference for the target video.\n<Picture 2> is the last frame of [Shot 1], serving as the exact ending-frame reference for the target video.\n<Subject 1> is A young man with short wavy black hair, wearing a dark grey suit jacket over a white collared shirt and a patterned tie, shown in <Picture 1>.\n<Subject 2> is A young woman with long brown hair tied back in a low ponytail, wearing a beige coat, shown in <Picture 1>.\n<Subject 3> is the upper clothing of <Subject 2>, described as A beige coat with a wide collar, shoulder strap detail, and a belt tied at the waist, with its visual detail sourced from <Picture 1>.\n<Audio 1> is the synchronized speech track for (S1), containing the supplied speaker's speech at its original timeline positions.\n<Audio 2> is the synchronized speech track for (S2), containing the supplied speaker's speech at its original timeline positions.\n\nsummary:\n[first-and-last frame completion + audio reuse] For the target video, <Picture 1> (from [Shot 1]) is fully referenced at 0.00 seconds, and <Picture 2> (from [Shot 1]) is fully referenced at 5.73 seconds. In a warmly lit restaurant, <Subject 1> and <Subject 2> sit across from each other at a checkered-cloth table as <Subject 2> handles a condiment jar and the two exchange brief dialogue.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - <Picture 1> is fully preserved as the exact opening frame of the target video.\n<Picture 2> ([Shot 1] last frame): fully_preserved - <Picture 2> is fully preserved as the exact ending frame of the target video.\n<Subject 1> (appears in [Shot 1]): fully_preserved - The man's facial features, hairstyle, suit, shirt, and tie remain consistent with the reference throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - The woman's facial features, hairstyle, and coat remain consistent with the reference throughout the shot.\n<Subject 3> (appears in [Shot 1]): fully_preserved - The beige coat's collar, shoulder strap, and waist belt remain visible and consistent with the reference throughout the shot.\n<Audio 1>: partially_copy - the supplied speech signal is copied directly at its original timeline positions while the target's other audio layers remain separate.\n<Audio 2>: partially_copy - the supplied speech signal is copied directly at its original timeline positions while the target's other audio layers remain separate.\n\ndetailed_description:\nLive-action cinematic drama with warm tungsten lighting, shallow depth of field, and a static medium two-shot framing.\n[Shot 1] In a warmly lit restaurant interior, <Subject 1> sits on the left side of a checkered-cloth table while <Subject 2> sits across from him on the right, wearing <Subject 3>. Behind them, an open kitchen counter with copper pendant lamps and staff in aprons forms the background. <Subject 2> leans forward, extending her right arm across the table to pick up a small condiment jar, her gaze directed at the items on the table. <Subject 1> watches her with a calm, attentive expression, his hands resting near the table edge. As the shot progresses, <Subject 2> lifts the jar, examines it briefly, and sets it back down while speaking (S1), with the synchronized speech signal copied directly from <Audio 1>, her mouth moving in sync with her words: <d>[Chinese] 辣椒要不要来点？</d> <Subject 1> maintains his seated posture, shifting his gaze slightly downward toward the table as he listens, then replies (S2), with the synchronized speech signal copied directly from <Audio 2>, <d>[Chinese] 说吧。</d> and continues, <d>[Chinese] 今天上午找我什么事儿啊？</d> The camera remains static throughout, holding the medium two-shot composition with soft foreground bokeh from out-of-focus elements at the frame edges. The target video ends on the exact visual state established by <Picture 2>.\n\noverall_soundscape:\nA quiet restaurant ambience with faint room tone, subtle clinking of tableware, and soft background movement from the open kitchen area.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "辣椒要不要来点？",
    "说吧。",
    "今天上午找我什么事儿啊？"
   ],
   "order": 42,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4624
  },
  {
   "id": "C18",
   "ratio": 2.0,
   "title": [
    "Hammer Strike with Impact Sound",
    "人物动作与落锤声同步生成"
   ],
   "desc": [
    "The smith strikes the hot iron once. Sparks fly and the ring of the anvil fades as he leans in.",
    "铁匠一锤落在烧红的铁条上。火星散去，他俯身察看，金属余音渐弱。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/C18.jpg",
   "file": "media/C18.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/C18-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with long dark hair brushed back from his face, a short mustache and a dark high-collared coat in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> strikes a heated iron bar once and listens to the ring of the anvil. <Picture 1> supplies his appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His angular face, brushed-back hair, facial hair and dark coat follow <Picture 1> throughout the shot.\n\ndetailed_description:\nOrange forge light and the blue of late evening meet across a smith’s face in a live-action workshop scene.\n[Shot 1] A fixed, slightly low medium shot shows <Subject 1> at an anvil near an open workshop door. His long hair is swept back, leaving his brow and cheekbones clear. Blue light from the doorway outlines the shoulders of his dark coat, while the glow from a small hearth warms one side of his face. The flat top of a heavy steel anvil crosses the bottom third of the shot. A short bar of orange-hot metal lies across it, held steady by long tongs in his left hand. In his right hand a compact hammer hangs clear of the glowing bar. The side view keeps the hammer, the work surface and his face distinct.\n\nHis gaze stays fixed on the bright tip of the bar. He raises the hammer to shoulder height beside his head. For a moment his forearm is still. Near the midpoint of the shot his elbow drops and the hammer travels in one short downward arc. The flat head meets the glowing metal with a single hard clang. Several tiny orange flecks scatter away from the contact point and go dark almost immediately. The hammer rebounds a few centimeters. A clear metallic ring lingers above the quiet crackle of the hearth.\n\nHe lowers the hammer beside the anvil and leans forward slightly to examine the flattened end of the bar. His lips remain closed. The orange glint in his eyes shifts as his head moves, and his concentrated expression eases. The camera stays still while the last trace of the ringing note decays, the bar resting firmly on the anvil.\n\noverall_soundscape:\nA low fire crackle and faint air moving through the open door give the workshop a quiet, resonant background.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 29,
   "people": 1,
   "scene": "",
   "gain": 0.2723
  },
  {
   "id": "T01b",
   "ratio": 1.826086956521739,
   "title": [
    "Text-to-Video with Speech",
    "纯文本生成有声视频"
   ],
   "desc": [
    "At dawn, a fisherman calls out to his crew and breaks into a grin.",
    "清晨雾散，渔民朝船上喊了一声，随即笑了起来。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/T01b.jpg",
   "file": "media/T01b.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A live-action close-up at eye level frames a weathered Chinese fisherman (S1) in a faded orange rain jacket and a blue knitted cap. Dawn light touches his cheek. Fishing boats rock in the softly blurred harbor behind him. The camera holds steady on his face.\n\nA gull cries over the quiet splash of waves. The fisherman lifts his eyes to the horizon, turns slightly toward the camera and calls in a warm, gravelly Mandarin voice, <d>[Chinese] 雾散了，咱们出海吧！</d> His mouth opens wide on the final syllable. He closes his lips and breaks into a broad smile.\n\noverall_soundscape:\nSmall waves lap against the hulls. A single gull calls near the beginning.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "雾散了，咱们出海吧！"
   ],
   "order": 48,
   "people": 1,
   "scene": "",
   "gain": 0.2138
  },
  {
   "id": "J-01",
   "ratio": 1.826086956521739,
   "title": [
    "Two People on One Pose Track",
    "双人共轨姿态控制"
   ],
   "desc": [
    "Two portraits and a shared pose sequence bring the friends’ palms together by the bicycle racks.",
    "两张人物照配合一段双人骨骼，让两位同学在自行车棚前击掌。"
   ],
   "type": "pose",
   "groups": [
    "pose"
   ],
   "poster": "posters/J-01.jpg",
   "file": "media/J-01.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/J-01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/J-01-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/J-01-v1.jpg",
     "kind": "video",
     "src": "inputs/J-01-v1.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with a low braid and a red hair clip in a blue-and-white gingham shirt with a purple backpack. Use <Picture 1> for appearance and follow the posture and movement of the figure on the left at the start in <Video 1>.\n<Subject 2> is the woman in a blue-and-white tracksuit with a ponytail and a beige backpack with pink straps. Use <Picture 2> for appearance and follow the posture and movement of the figure on the right at the start in <Video 1>.\n\nsummary:\n[reference generation] Among parked bicycles at night, <Subject 2> offers a high-five. <Subject 1> returns it and their hands briefly clasp before they lower their arms. In the shared pose sequence <Video 1>, <Subject 1> follows the figure on the left at the start, and <Subject 2> follows the figure on the right at the start.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman with a low braid and a red hair clip in a blue-and-white gingham shirt with a purple backpack, using <Picture 1> as the visual reference. Follow the figure on the left at the start in <Video 1> for raising her hand to meet the other woman's palm and lowering her arm afterward.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman in a blue-and-white tracksuit with a ponytail and a beige backpack with pink straps, using <Picture 2> as the visual reference. Follow the figure on the right at the start in <Video 1> for holding her left palm up, patting the other woman's arm with her right hand, and then lowering her arms.\n\ndetailed_description:\nThe nighttime framing keeps the two women sharp against the softly blurred bicycles.\n[Shot 1] A static, eye-level medium shot with a shallow depth of field frames two young East Asian women standing face-to-face in profile at night amid rows of parked bicycles under a concrete pillar. <Subject 1> on the left has dark hair in a low braid with bangs and a red clip, wearing a blue-and-white gingham button-up over a white collared shirt, light gray pants, and a purple backpack. <Subject 2> on the right has dark hair in a ponytail with a pink-and-blue tie and bangs, wearing a blue-and-white tracksuit jacket, matching pants, and a beige backpack with pink straps. Warm streetlights and cool ambient lighting illuminate them against the dark, tree-lined background, creating a warm, nostalgic atmosphere.\n\nInitially, the woman on the right holds her left hand up for a high-five, smiling gently at the woman on the left, who stands with her arms down and a reserved expression. The woman on the right then reaches out with her right hand to lightly pat the other woman's right upper arm before lowering it. In response, the woman on the left raises her right hand and claps it against the woman on the right's upheld left palm in a high-five. Their hands briefly clasp at the peak of the motion before both women lower their arms to their sides as the woman on the right's smile widens.\n\nThroughout the clip, slow, sentimental non-diegetic background music plays, featuring sustained keyboard chords, a gentle drumbeat, bass, and a wordless, melancholic vocal humming melody that swells softly and continues until the end, with no diegetic sounds audible.\n\noverall_soundscape:\nNo diegetic sounds are audible.\n\nnon_diegetic_music:\nSlow sentimental keyboard chords, drumbeat, bass, and wordless humming swell softly.",
   "lines": [],
   "order": 8,
   "people": 2,
   "scene": "",
   "gain": 0.3802
  },
  {
   "id": "Z17",
   "ratio": 2.4,
   "title": [
    "Voice Transfer to New Dialogue",
    "新台词音色迁移"
   ],
   "desc": [
    "The bookseller looks up from the counter to reassure her last customer. The light by the door is still on.",
    "书店快打烊了。店主抬头告诉最后一位客人不用着急，门口的灯还亮着。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z17.jpg",
   "file": "media/Z17.mp4",
   "family": "TA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "seconds": 2.96,
     "wave": [
      15,
      46,
      83,
      95,
      55,
      43,
      51,
      87,
      94,
      97,
      99,
      100,
      95,
      92,
      90,
      77,
      72,
      75,
      67,
      68,
      76,
      68,
      65,
      56,
      53,
      40,
      35,
      21,
      19,
      18,
      16,
      13,
      10,
      11,
      10,
      7,
      11,
      6,
      4,
      13,
      37,
      60,
      62,
      74,
      76,
      84,
      88,
      66,
      71,
      72,
      71,
      58,
      53,
      18,
      26,
      44,
      43,
      53,
      68,
      68,
      66,
      58,
      39,
      38,
      31,
      17,
      13,
      12,
      5,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Z17-a1.wav",
     "role": "voice",
     "gain": 1.1092
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre sample for the bookshop owner (S1).\n\nsummary:\n[audio reference] The bookshop owner speaks a new line in the voice of <Audio 1>. \n\nretention_analysis:\n<Audio 1>: reference - use the speaker’s vocal timbre and delivery to say the new words in the shot description. The sample is for voice identity only.\n\ndetailed_description:\n[Shot 1] In a quiet bookshop, the woman in her thirties wears a thin cream scarf over her dark jacket. Warm light catches the edge of her glasses. A steady head-and-shoulders shot shows her facing just left of the lens. She looks up from the counter and addresses the last customer in a warm, matter-of-fact tone. With a clear view of the lips, the speaker (S1) says in the timbre of <Audio 1>, <d>[Chinese] 不用着急，门口的灯还亮着呢。</d> She closes her lips and gives a little smile.\n\noverall_soundscape:\nLow room tone, with a soft brush of paper before she speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不用着急，门口的灯还亮着呢。"
   ],
   "order": 101,
   "people": 1,
   "scene": "",
   "gain": 0.3631
  },
  {
   "id": "X36",
   "ratio": 1.826086956521739,
   "title": [
    "Two-Person Reaction to Confetti",
    "双人外观与同步反应生成"
   ],
   "desc": [
    "A party popper goes off, and a couple turn to each other under a shower of golden confetti as guests applaud.",
    "礼花一响，金色纸片从花拱门下飘落。两人在掌声中转头相视。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/X36.jpg",
   "file": "media/X36.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X36-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X36-i2.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older woman in a white lace wedding gown and sheer veil in <Picture 1>.\n<Subject 2> is the older man with short dark hair in a black Mandarin-collar jacket in <Picture 2>.\n\nsummary:\n[reference generation] A couple smile at one another under a shower of confetti. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the older woman in a white lace wedding gown and sheer veil from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the older man with short dark hair in a black Mandarin-collar jacket from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A fixed, eye-level two-shot frames <Subject 1> on the left and <Subject 2> on the right from the waist up. Green foliage and cream roses fill a garden arch behind them. They stand shoulder to shoulder, looking ahead. At a festive pop, fluttering pieces of golden confetti drift down around them. She turns with a surprised smile. He looks over at her and gives a small bow. The fine edge of her veil lifts and settles while loose paper lands on his shoulders.\n\noverall_soundscape:\nA soft party popper, light paper rustle and the sound of guests applauding from outside the shot. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 93,
   "people": 2,
   "scene": "",
   "gain": 0.5129
  },
  {
   "id": "W19",
   "ratio": 1.826086956521739,
   "title": [
    "Mechanical Sound and Motion from Text",
    "文本生成机械运动与音效"
   ],
   "desc": [
    "A tiny inventor watches a white cloud swell under a glass dome. Blue beads bounce off the brass machine and scatter across the workbench.",
    "小发明家看着玻璃罩里的白云慢慢膨起。蓝色小珠从黄铜机器上弹落，散在工作台上。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W19.jpg",
   "file": "media/W19.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A handcrafted stop-motion miniature in a warm workshop. A small original clay inventor with a copper-colored apron, round black spectacles and a single white curl stands to the left of a brass kettle-shaped machine on a walnut bench. A transparent blue glass dome rests over the spout. The macro camera is locked in place.\n\nThe machine gives a mechanical click. A soft puff of white felt appears inside the dome, swells and curls into a miniature cloud. A few tiny blue glass beads fall from the cloud like rain, bouncing gently against the brass base. The inventor bends closer, then sits back on his heels with a delighted smile. The clay retains fine thumbprints and the dome stays clear.\n\noverall_soundscape:\nA switch click, a short puff of air and the light patter of glass beads landing on metal. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 90,
   "people": 1,
   "scene": "",
   "gain": 1.9498
  },
  {
   "id": "R06",
   "ratio": 2.0,
   "title": [
    "Recasting a Bookshop Scene",
    "双人换角与书铺换景"
   ],
   "desc": [
    "A bookseller lifts a blue ledger from a leather case and turns it toward the woman at the counter.",
    "书铺掌柜从皮箱里取出一本蓝皮账簿，翻转书身给柜台旁的女子看。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/R06.jpg",
   "file": "media/R06.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/R06-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/R06-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/R06-v1.jpg",
     "kind": "video",
     "src": "inputs/R06-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with long dark hair swept back, small earrings and a white blouse in <Picture 1>. Her gaze follows the performer on the left of <Video 1>.\n<Subject 2> is the older man with wire-rim glasses low on his nose, a dark cloth cap, a mustache and a textured gray vest in <Picture 2>. His hands follow the performer on the right of <Video 1>.\n<Video 1> is the silent reference for the shot framing, camera movement and timing of the performance.\n\nsummary:\n[reference generation] <Subject 2> lifts a blue ledger from a case and shows it to <Subject 1> in an old bookshop. The lifting motion and change of gaze come from <Video 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain her face, long hair and white blouse as she watches the book.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Retain his glasses, cap, facial hair and gray vest as he lifts and presents the ledger.\n<Video 1> (single-shot framing and performance timing): fully_preserved - follow its camera path and action sequence throughout the shot. Cast and surroundings are defined independently.\n\ndetailed_description:\nThe shop is lined with shelves of clothbound books. A high window catches the brass corners of an open leather case on the counter.\n[Shot 1] Use the gentle lateral drift and waist-up framing of <Video 1>. <Subject 1> from <Picture 1> stands on the left, her hand resting against the open case. <Subject 2> from <Picture 2> stands close on the right, looking down through his glasses. In the first second he draws a thick blue clothbound ledger vertically from the case. The spine scrapes softly against the leather. He catches the cover in his other palm near 00:01.100 with a distinct, muted slap. He rotates the book so the broad blue cover faces the woman, lowers it to chest height and steadies it between them. Her eyes travel up from the book to his face as he turns toward her. Hold the glance, with the book still in his hands, to the end of the 4.46-second shot.\n\noverall_soundscape:\nA light leather creak, the scrape of a binding and one soft slap as the book meets the palm. Quiet room tone continues without speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 24,
   "people": 2,
   "scene": "new",
   "gain": 1.122
  },
  {
   "id": "APP-07-1",
   "ratio": 2.0,
   "title": [
    "First-Frame Animation",
    "首帧驱动生成"
   ],
   "desc": [
    "The first frame sets the scene. After the invitation, one card changes hands and the other stays with the woman in white.",
    "首帧确定人物与构图。白衣女子说完“选一张”，对方取走蓝卡，她留下白卡。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/APP-07-1.jpg",
   "file": "media/APP-07-1.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/APP-07-1-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the first frame of [Shot 1], showing a medium close-up over-the-shoulder composition with a left-foreground woman in a beige cardigan and white dotted top seen from the rear three-quarter profile facing a sharply focused woman on the right in a textured white puff-sleeve blouse with a ruffled collar, gold chain strap, and round bluish earring, who is already holding a white business card with a red logo and pink lower-right text toward the left woman and a light blue business card with a red heart-like icon and dark upper-right text at her chest, set against a gray ceiling, recessed lights, and blurred glass walls.\n\nsummary:\n[keyframe completion] <Picture 1> establishes the first frame of a 5.51-second cinematic single shot in which a smiling woman on the right presents a white card and a light blue card to a woman on the left, who then reaches out and takes the blue card.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - The composition, two women’s positions, card-holding poses, costumes, background, and opening presentation state from <Picture 1> are retained as the opening frame before the action continues.\n\ndetailed_description:\nCinematic medium close-up, over-the-shoulder shot from eye level, with cool, desaturated teal-gray tones, soft side lighting, and a shallow depth of field keeping the woman on the right in sharp focus while the woman on the left and the background remain softly blurred, revealing a dimly lit indoor space with a gray ceiling, recessed lights, and blurred glass walls. [Shot 1] From <Picture 1>, a woman with shoulder-length, wavy dark brown hair is seen from the rear three-quarter profile in the left foreground, wearing a beige cardigan over a white top with small dark dots; facing her on the right is a young Asian woman with dark hair tied back and loose strands framing her face, wearing a textured white puff-sleeve blouse with a ruffled collar, pearl-like buttons, a gold chain strap over her right shoulder, and a round bluish earring on her left ear. In the opening frame, the woman on the right already holds up two rectangular business cards between the women: a white card in her right hand with a red logo and pink text at the bottom right, and a light blue card in her left hand with a red heart-like icon on the left and dark text in the upper right, while her mouth is open in a bright smile with raised eyebrows. The young Asian woman on the right, established as (S1), has a bright, high-pitched vocal tone, and she vocalizes a playful, drawn-out, high-pitched fanfare sound <d>[Mandarin] dēng dēng</d>. (S1) immediately follows this in a clear, cheerful Mandarin voice by saying, <d>[Mandarin] 选一张。</d>, slightly shaking both cards toward the other woman before closing her mouth into a warm, expectant smile with her gaze fixed on the woman on the left. The woman on the left shifts her head slightly, looking from the white card toward the light blue card. At about 00:02, the woman on the left raises her right hand, holding a light-colored paper bag or folded paper, and reaches toward the light blue card. Around 00:04, her fingers grasp the lower edge of the light blue card, and at about 00:05 the woman on the right maintains her gentle smile, tilts her head subtly, and releases her grip with a delicate outward curl of her left fingers, allowing the woman on the left to take the light blue card while keeping the white card raised in her right hand. Throughout the shot, the camera remains steady with minimal movement.\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nA light, playful instrumental soundtrack featuring plucked strings and bright, whimsical xylophone-like percussion plays continuously throughout the shot, swelling slightly after the spoken line.",
   "lines": [
    "dēng dēng",
    "选一张。"
   ],
   "gain": 0.4169,
   "order": 2,
   "people": 2,
   "scene": ""
  },
  {
   "id": "W20",
   "ratio": 2.4,
   "title": [
    "Paper Animation from Text",
    "文本生成剪纸动画"
   ],
   "desc": [
    "A traveler stops on a white paper path. A folded bird glides over the green hat and disappears among the trees.",
    "黄衣旅人在白纸小径上停步。一只白色纸鸟掠过绿帽，隐入层层树影，手边的灯笼晃了晃。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W20.jpg",
   "file": "media/W20.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] An original layered paper-cut animation in a miniature midnight forest. A paper traveler in a vivid yellow coat and an oversized green hat walks along a folded white path. Layered indigo fir trees rise behind the traveler. A round lantern glows amber at their side. The side view reveals the cut edges and fine grain of the paper.\n\nThe camera moves smoothly alongside the traveler. A folded paper owl perched above the path opens both wings with a dry rustle and glides across the lantern light. The traveler stops and lifts their head to follow its flight. The owl disappears between the layers of trees. The lantern swings once, casting an elliptical shadow along the path, then settles.\n\noverall_soundscape:\nLight dry taps of footsteps, a sudden flutter of stiff paper and a soft creak as the lantern swings. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 70,
   "people": 1,
   "scene": "",
   "gain": 12.5893
  },
  {
   "id": "Z01",
   "ratio": 2.0454545454545454,
   "title": [
    "Steam Release from a Sound Effect",
    "泄压音效驱动蒸汽生成"
   ],
   "desc": [
    "A sharp hiss cuts through the low rumble of machinery. White mist fills the porthole, then clears as the technician watches.",
    "机械低鸣中传来短促的泄压声。白雾漫过圆窗，又在技术员眼前渐渐散去。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z01.jpg",
   "file": "media/Z01.mp4",
   "family": "TA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "seconds": 3.641,
     "wave": [
      95,
      94,
      85,
      78,
      88,
      88,
      88,
      81,
      88,
      87,
      82,
      85,
      81,
      84,
      91,
      92,
      100,
      93,
      70,
      54,
      60,
      52,
      51,
      60,
      57,
      63,
      55,
      55,
      65,
      63,
      54,
      63,
      60,
      53,
      59,
      60,
      54,
      56,
      54,
      47,
      46,
      59,
      73,
      72,
      68,
      68,
      81,
      78,
      78,
      74,
      79,
      78,
      53,
      70,
      67,
      56,
      53,
      67,
      62,
      67,
      60,
      66,
      73,
      64,
      72,
      73,
      61,
      61,
      69,
      69,
      72,
      53
     ],
     "kind": "audio",
     "src": "inputs/Z01-a1.wav",
     "role": "sfx",
     "gain": 4.6774
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the short hiss and low mechanical rumble for the air lock.\n\nsummary:\n[audio reuse] A technician in a yellow pressure suit watches a steel air lock through a small illuminated viewport. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A technician in a yellow pressure suit watches a steel air lock through a small illuminated viewport. A steady eye-level live-action medium shot frames her in profile at the right and the circular latch at the left. Cold blue light grazes the scuffed metal. At the sharp hiss near 0.7 seconds in <Audio 1>, a jet of white condensation bursts from the narrow valve above the latch, spreads across the glass and gradually clears. She blinks and leans back slightly. Her mouth stays closed. The circular door remains shut.\n\noverall_soundscape:\nUse the rumbling machinery and short pressure release from <Audio 1>. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 104,
   "people": 1,
   "scene": "",
   "gain": 5.0699
  },
  {
   "id": "Y14",
   "ratio": 1.826086956521739,
   "title": [
    "Tea Service Motion Transfer",
    "端茶动作迁移与换景"
   ],
   "desc": [
    "In a lakeside pavilion, a man in teal carries a tray toward the tea table as a woman in pink watches from beside a pillar.",
    "湖边亭中，青衣男子端着茶盘走向茶桌，粉衣女子站在柱旁看着他。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Y14.jpg",
   "file": "media/Y14.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Y14-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/Y14-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/Y14-v1.jpg",
     "kind": "video",
     "src": "inputs/Y14-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman in a flowing pale pink robe with her hair pinned up from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a man with his hair in a topknot, a long teal robe and a broad dark belt from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A host walks toward a guest with a bowl of tea. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nLive-action period scene in a lakeside tea pavilion. The view through open wooden arches reveals a misty lake and willows. A tea table occupies the center. The camera pulls back slowly and drifts right.\n[Shot 1] <Subject 1>, a woman in a flowing pale pink robe with her hair pinned up, is on the left. <Subject 2>, a man with his hair in a topknot, a long teal robe and a broad dark belt, is on the right. The woman stands near a post at frame left, a hand near her face as she watches the man. Starting behind the table on the right, he takes measured steps diagonally toward the left foreground. A shallow wooden tray supporting one tea bowl stays level at his waist. His robe sways with each step. He draws alongside the table near 00:04.700 and looks at his guest. She remains in place. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nSoft steps on the pavilion floor, the brush of the robe and faint bubbling from a kettle. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 81,
   "people": 2,
   "scene": "new",
   "gain": 6.7608
  },
  {
   "id": "D-03",
   "ratio": 2.4,
   "title": [
    "Separate Pose Tracks for Two People",
    "双人分轨控制行走与站立"
   ],
   "desc": [
    "Separate skeletons bring the woman closer while the man holds his position. The camera follows from the side.",
    "两路独立骨架控制一动一静的两人。镜头横移，粉衣女子走近，黑衣男子留在原地。"
   ],
   "type": "pose",
   "groups": [
    "pose"
   ],
   "poster": "posters/D-03.jpg",
   "file": "media/D-03.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/D-03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/D-03-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/D-03-v1.jpg",
     "kind": "video",
     "src": "inputs/D-03-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/D-03-v2.jpg",
     "kind": "video",
     "src": "inputs/D-03-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> among tall grass. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nThe outdoor scene maintains its soft, natural look.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, standing in a grassy field. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Tall, wind-blown beige grass occupies the foreground, rising to their knees, while an out-of-focus green hillside with sparse bushes and distant white structures fills the background under soft, diffused daylight.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "gain": 0.5754,
   "order": 3,
   "people": 2,
   "scene": ""
  },
  {
   "id": "X25",
   "ratio": 1.826086956521739,
   "title": [
    "Joint Gaze from Two Portraits",
    "双人像引导视线跟随"
   ],
   "desc": [
    "A ray crosses the glass roof of an aquarium tunnel. Two visitors turn together to follow it.",
    "水族馆的玻璃穹顶上，一条鳐鱼游过。两人一起转头，目光追着它的尾巴。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/X25.jpg",
   "file": "media/X25.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X25-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X25-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with short dark hair in a pale gray V-neck top in <Picture 1>.\n<Subject 2> is the woman with thick wavy dark hair, a black jacket and a gold necklace in <Picture 2>.\n\nsummary:\n[reference generation] A large ray glides overhead in an aquarium tunnel. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the young man with short dark hair in a pale gray V-neck top from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the woman with thick wavy dark hair, a black jacket and a gold necklace from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A low-angle medium two-shot inside an ocean-blue aquarium tunnel holds <Subject 1> on the left and <Subject 2> at the right. Rippling light plays gently across their faces. A wide dark ray drifts from the upper left to the upper right above the curved glass, flexing its two triangular fins in a slow wave. Both visitors tilt their heads up, then turn right to follow the tail as it disappears. Tiny silver fish move behind them. The camera stays level and the two faces remain clear.\n\noverall_soundscape:\nLow filtration machinery, a muted wash of moving water and soft shoe scuffs echoing in the tunnel. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 94,
   "people": 2,
   "scene": "",
   "gain": 1.4622
  },
  {
   "id": "X01",
   "ratio": 2.0,
   "title": [
    "Gaze Tracking from a First Frame",
    "首帧引导视线跟随"
   ],
   "desc": [
    "She lowers her pen and follows a paper plane with her eyes. As it dips below the desk, she looks down, then back up with a smile.",
    "女子放下笔，目光追着一架纸飞机。飞机落到桌下，她低头看了一眼，又笑着抬起头。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X01.jpg",
   "file": "media/X01.mp4",
   "family": "R2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X01-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a fixed medium close-up starts from <Picture 1>. A woman in a white shirt and red tie sits at her desk, a pen raised just below her chin. Daylight stripes the blue office wall through white blinds. Her gaze rests high to the left. The pen lowers out of view. Her eyes light up as a small folded white paper plane glides in from the upper left, crosses the open space beside her shoulder and dips out through the bottom of the frame. A dry paper flutter follows its descent. She leans down to look for it, then straightens, looking to the left with an amused closed-mouth smile. The plant, blinds and desk lamp remain in place.\n\noverall_soundscape:\nA soft office hum and the airy flick of folded paper, followed by a light tap below the desk. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 65,
   "people": 1,
   "scene": "",
   "gain": 2.6915
  },
  {
   "id": "B275",
   "ratio": 2.0,
   "title": [
    "Two-Speaker Voice Control",
    "双人对话音色控制"
   ],
   "desc": [
    "On a park bench, she asks how much he has saved. He looks up and adds that he still takes on design work.",
    "公园的长椅上，女子问他攒了多少钱。男子抬头想了想，接着说自己还在接设计的活儿。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/B275.jpg",
   "file": "media/B275.mp4",
   "family": "RA2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B275-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/B275-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 0.76,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      15,
      40,
      75,
      84,
      87,
      89,
      96,
      95,
      94,
      94,
      94,
      93,
      87,
      65,
      51,
      34,
      26,
      51,
      66,
      100,
      91,
      93,
      92,
      91,
      88,
      83,
      76,
      77,
      78,
      67,
      66,
      58,
      55,
      55,
      42,
      28,
      21,
      23,
      25,
      23,
      31,
      36,
      27,
      28,
      34,
      48,
      57,
      54,
      51,
      47,
      48,
      48,
      45,
      43,
      42,
      42,
      36,
      32,
      27,
      23,
      17,
      15,
      11,
      7,
      5,
      4
     ],
     "kind": "audio",
     "src": "inputs/B275-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.5495
    },
    {
     "num": 2,
     "seconds": 1.26,
     "wave": [
      4,
      4,
      18,
      63,
      80,
      86,
      94,
      90,
      92,
      78,
      66,
      79,
      90,
      93,
      100,
      95,
      56,
      34,
      52,
      97,
      86,
      77,
      69,
      71,
      61,
      69,
      77,
      82,
      80,
      62,
      47,
      42,
      54,
      72,
      77,
      53,
      53,
      78,
      88,
      68,
      60,
      52,
      50,
      63,
      74,
      75,
      64,
      35,
      33,
      29,
      42,
      50,
      55,
      48,
      49,
      59,
      54,
      52,
      57,
      49,
      49,
      52,
      35,
      33,
      24,
      21,
      15,
      10,
      6,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/B275-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 0.5957
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S2); the reference recording’s words are not copied.\n\nsummary:\n[reference generation + audio reference] The target video shows <Subject 1> and <Subject 2> seated together on a park bench at night. <Subject 1> asks about his money, and <Subject 2> explains that he has saved tens of thousands of yuan and is still taking design work, while <Subject 1> listens with a faint smile.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The task retains the seated posture.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained. The task retains the seated posture.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a live-action cinematic night scene with soft directional key lighting on the subjects, a dark blurred park background, and a static medium two-shot framing.\n[Shot 1] A static medium two-shot frames <Subject 1> and <Subject 2> seated side by side on a wooden park bench at night, with a dark, softly blurred background of grass, foliage, and distant structures. <Subject 1> sits on the left, her left arm resting along the back of the bench, her body angled slightly toward <Subject 2>, and her gaze directed at him with a faint smile. <Subject 2> sits on the right, turned in profile toward <Subject 1>, his hands resting in his lap. <Subject 1> (S1), using the voice timbre of <Audio 1>, holds her gaze on <Subject 2> and asks, <d>[Chinese] 你有多少钱?</d> In the early part of the shot, <Subject 1> continues watching <Subject 2> while he speaks, his mouth moving and his expression shifting as he talks. <Subject 2> (S2), using the voice timbre of <Audio 2>, replies, <d>[Chinese] 我已经攒了几万块钱了.</d> Mid-shot, <Subject 2> turns his head slightly away from her, lifting his gaze upward and to the side with a more animated, open-mouthed expression, while <Subject 1> continues watching him, her smile steady. <Subject 2> (S2) adds, <d>[Chinese] 还在继续接设计的活儿.</d> Toward the end of the shot, <Subject 2> turns his face back toward <Subject 1>, resuming direct eye contact as he continues speaking, and <Subject 1> maintains her attentive posture and gaze on him. The camera remains stationary throughout, holding the same composition and framing with no visible movement.\n\noverall_soundscape:\nA quiet outdoor night ambience with a low, continuous environmental rumble and faint distant traffic noise.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental underscore featuring a soft piano melody over sustained string pads, playing quietly beneath the scene as audience-only background music.",
   "lines": [
    "你有多少钱?",
    "我已经攒了几万块钱了.",
    "还在继续接设计的活儿."
   ],
   "order": 97,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4842
  },
  {
   "id": "APP-23-2",
   "ratio": 2.142857142857143,
   "title": [
    "Recasting While Preserving a Nod",
    "换角并保留点头动作"
   ],
   "desc": [
    "The gallery scene moves to a bright interior. A woman follows the source performer’s gaze and nod, then closes with a smile.",
    "画廊变成明亮的室内空间。卷发女子复现源表演的视线和点头，最后微笑收口。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/APP-23-2.jpg",
   "file": "media/APP-23-2.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/APP-23-2-v1.jpg",
     "kind": "video",
     "src": "inputs/APP-23-2-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with voluminous curly brown hair wearing a houndstooth blazer. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the bright interior with white columns and a light blue partition, <Subject 1> offers encouragement and ends with a slight smile. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the bright interior with white columns and a light blue partition.\n\ndetailed_description:\nThe lighting is soft, even, and diffused, creating a clean, contemporary visual aesthetic with a cool-toned background contrasting against her warm skin tones, brown hair, and vivid red lips.\n\n[Shot 1] Following the composition and camera behavior of <Video 1>, an eye-level, static close-up shot frames a woman, <Subject 1> (S1), on the left side of the composition against a softly blurred, brightly lit indoor background featuring white structural columns and a light blue partition with pink shapes on the right. Use the performance timing from <Video 1> for this beat: <Subject 1> offers encouragement and ends with a slight smile. The woman has voluminous, shoulder-length, curly dark brown hair, bright red lipstick, and a gold circular pendant earring hanging from her visible right ear. She wears a brown-and-white houndstooth blazer.\n\nAt the start of the clip, her head is tilted slightly downward to the right with her eyes closed and lips softly closed. She swiftly opens her eyes, raises her head slightly, and gazes steadily toward the lower right off-screen space as she begins speaking in Mandarin in a clear, brisk, and encouraging medium-pitched voice: <d>[Chinese] 你有那么多好作品，肯定有的是人抢着要你。</d> While speaking the first clause, her eyebrows lift slightly and her head nods subtly for emphasis, causing her curls and gold earring to sway gently. After a brief pause between the two clauses, she widens her eyes slightly and delivers the second phrase with an earnest, reassuring inflection. In the out-of-focus background on the far left, a dark silhouette walks past from right to left as she finishes speaking. Following her final word, she closes her mouth into a gentle, slight smile while maintaining her steady gaze toward the right against a quiet indoor room tone.\n\noverall_soundscape:\nQuiet room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你有那么多好作品，肯定有的是人抢着要你。"
   ],
   "gain": 0.3199,
   "order": 4,
   "people": 1,
   "scene": "new"
  },
  {
   "id": "APP-24-1",
   "ratio": 1.826086956521739,
   "title": [
    "Two-Person Recasting in a New Scene",
    "双人换角与场景替换"
   ],
   "desc": [
    "Two women at a building entrance exchange a glance, grip their shoulder straps and set off.",
    "展厅中的男女换成门前的两位女性，保留对视、抓肩带和起步的动作。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/APP-24-1.jpg",
   "file": "media/APP-24-1.mp4",
   "family": "TV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/APP-24-1-v1.jpg",
     "kind": "video",
     "src": "inputs/APP-24-1-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a dark pinstriped shirt. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Subject 2> is the woman in a beige collared dress. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the building entrance, the women stand outside the entrance and begin walking. Follow the composition, camera behavior, and performance rhythm of <Subject 1> and <Subject 2> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Subject 2>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the building entrance.\n\ndetailed_description:\n[Shot 1] Following the composition and camera behavior of <Video 1>, in a medium, eye-level shot with a shallow depth of field, two women stand side by side outside a building entrance, illuminated by soft, even lighting. Use the performance timing from <Video 1> for this beat: The women stand outside the entrance and begin walking. <Subject 1> is the woman in a dark pinstriped shirt. <Subject 2> is the woman in a beige collared dress. The woman on the left has shoulder-length brown hair styled half-up, small gold earrings, and wears a dark blue, white-striped button-down shirt over a white undershirt, a wristwatch on her left wrist, and a black backpack slung over her right shoulder. The woman on the right has long, straight dark brown hair, delicate earrings, red lipstick, and wears a light beige utility jacket with a drawstring waist and chest pockets over a light blue top, carrying a black backpack over her right shoulder. In the softly blurred background, a glass doorway with dark frames is flanked by a stone-textured wall with green foliage and red flowers on the right, and a brightly lit interior with a blue sign on the left.\n\nAt the start of the clip, the woman on the left faces right, looking directly at the woman on the right with slightly furrowed brows and parted lips. The woman on the right looks down and to the left with a somber expression, holding her backpack strap with her right hand. Around 00:01, the woman on the right turns her head to look at the woman on the left, then shifts her gaze forward and to the right while the woman on the left turns her head forward, sighing subtly as her mouth opens slightly. Both women then begin walking toward the right of the frame as the camera pans right to track their movement. As she begins to walk, the woman on the left raises both hands to her shoulders, placing her left hand near her collar before grasping her backpack strap with her right hand and resting her left hand against her chest. Simultaneously, the woman on the right adjusts her grip on her backpack strap with her right hand while her left hand rests near her waist. As they walk, the woman on the left glances downward and blinks slowly with a pensive expression, while the woman on the right maintains a steady gaze ahead toward the right. Throughout the clip, a gentle, melancholic instrumental melody featuring acoustic guitar and soft rhythmic percussion plays continuously over low ambient background noise, accompanied by the faint rustling of clothing and soft footsteps as the women begin to walk.\n\noverall_soundscape:\nLow ambience, clothing rustle, and soft footsteps.\n\nnon_diegetic_music:\nAcoustic guitar and soft rhythmic percussion.",
   "lines": [],
   "gain": 0.4955,
   "order": 5,
   "people": 2,
   "scene": "new"
  },
  {
   "id": "E4-02",
   "ratio": 1.826086956521739,
   "title": [
    "Portrait, Prop and Sound Control",
    "人物、道具与音效控制"
   ],
   "desc": [
    "A portrait, a glass mug and a living room set the scene for a sneeze and the rustle of a tissue.",
    "人物、玻璃杯与客厅分别取自三张参考图，低头打喷嚏和抽纸的动作跟随音效。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/E4-02.jpg",
   "file": "media/E4-02.mp4",
   "family": "RA2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/E4-02-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/E4-02-i2.webp",
     "role": "mug"
    },
    {
     "num": 3,
     "kind": "image",
     "src": "inputs/E4-02-i3.webp",
     "role": "scene"
    },
    {
     "num": 1,
     "seconds": 6.856,
     "wave": [
      11,
      10,
      11,
      14,
      14,
      21,
      24,
      18,
      13,
      11,
      11,
      10,
      17,
      100,
      28,
      25,
      10,
      11,
      16,
      12,
      11,
      12,
      34,
      37,
      33,
      23,
      20,
      16,
      12,
      15,
      23,
      27,
      30,
      29,
      20,
      42,
      23,
      23,
      23,
      26,
      30,
      31,
      31,
      25,
      28,
      25,
      20,
      12,
      13,
      13,
      18,
      14,
      13,
      15,
      18,
      17,
      23,
      21,
      15,
      12,
      13,
      14,
      13,
      36,
      16,
      13,
      12,
      12,
      31,
      16,
      13,
      12
     ],
     "kind": "audio",
     "src": "inputs/E4-02-a1.wav",
     "role": "sfx",
     "gain": 0.8414
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is man in a black jacket with green checkered panels and a white collar, with appearance guided by <Picture 1>.\n<Subject 2> is clear glass mug with a gold handle held by the woman, with appearance guided by <Picture 2>.\n<Subject 3> is the reference setting, with appearance guided by <Picture 3>.\n<Audio 1> is the synchronized sound effects and ambience layer from the target shot.\n\nsummary:\n[reference generation + audio reuse] In a warmly lit modern living room, <Subject 2> sits on a white sofa wrapped in a dark green blanket, holding a clear glass mug with a gold handle. She sneezes abruptly, causing <Subject 1>, a young man in a black jacket with green checkered panels, to react with concern. He offers her a tissue, but she wipes her nose with her sleeve instead, ending with a tired expression.\n\nretention_analysis:\n<Subject 1>: fully_preserved - use the referenced appearance in the target scene.\n<Subject 2>: fully_preserved - use the referenced appearance in the target scene.\n<Subject 3>: fully_preserved - use the referenced appearance in the target scene.\n<Audio 1>: partially_copy - copy this layer at its original time in the target mix.\n\ndetailed_description:\nThe target video is a realistic, cinematic scene with warm indoor lighting and a static medium eye-level composition. Use <Subject 3> for the appearance of the reference setting.\n[Shot 1] The scene opens in a modern living room with a gray wall, a pink hexagonal shelf, and a fluted peach panel. <Subject 2>, a young woman with dark brown hair in a ponytail and black-framed glasses, sits on a white sofa wrapped in a textured dark green blanket. She wears a white collared shirt and holds <Subject 2>, a clear glass mug with a gold handle, in her lap. To her right, <Subject 1>, a young man with short dark hair wearing a black jacket with green checkered panels and a white collar, crouches near her. The woman inhales sharply, her eyes squeezing shut, and then pitches her head forward in a sudden sneeze. <Subject 1> leans back slightly, turning his head toward the foreground with a concerned expression. He reaches out and pulls a white tissue from an orange box on the table, extending it toward her. The woman lowers the mug, pulls the fabric of her left sleeve over her hand, and wipes her nose twice. <Subject 1> freezes with the tissue held out, his eyebrows drawing together as a loud, comical gulping sound effect plays. The shot ends with the woman looking down with a tired expression.\nDirectly reuse the sound effects and ambience layer from <Audio 1> at its original timing and level.\n\noverall_soundscape:\nThe scene features the sharp, high-pitched vocalized sound of a sneeze, the crisp rustling of a tissue being pulled from a box, and a loud, comical gulping sound effect. <Audio 1> provides the synchronized sound effects for these actions.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 9,
   "people": 2,
   "scene": "",
   "gain": 1.0351
  },
  {
   "id": "APP-23-3",
   "ratio": 2.0,
   "title": [
    "Recasting a Speaker at a Desk",
    "办公场景换角与动作保留"
   ],
   "desc": [
    "A writer’s pen gesture and upward glance guide an editor as she announces a new feature.",
    "沿用参考视频中落笔和抬眼的节奏，让女编辑在办公室介绍下期专题。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/APP-23-3.jpg",
   "file": "media/APP-23-3.mp4",
   "family": "TV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/APP-23-3-v1.jpg",
     "kind": "video",
     "src": "inputs/APP-23-3-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a dark navy and white vertically striped shirt. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the office desk and surrounding workspace, <Subject 1> describes the upcoming feature from her office desk. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the office desk and surrounding workspace.\n\ndetailed_description:\n[Shot 1] Following the composition and camera behavior of <Video 1>, a static, eye-level medium shot with a shallow depth of field frames an adult woman, <Subject 1> (S1), seated at an office desk in a cool-toned, softly lit indoor setting. Use the performance timing from <Video 1> for this beat: <Subject 1> describes the upcoming feature from her office desk. She has dark, wavy hair tied back with a loose side-swept bang, and wears small hoop earrings, a silver rectangular watch on her right wrist, a silver ring on her right ring finger, a gray lanyard, and a dark blue-and-white vertically striped collared shirt with tied three-quarter sleeves. Behind her, out-of-focus black mesh office chairs and gray glass-paneled cabinets filled with white binders line the background. In the foreground, a gray printer and two angled white tablet screens sit on the left, while a white tumbler with a clear lid and a green-labeled bottle with a red cap rest on the right.\n\nAt the start of the clip, the woman has her eyes closed and her head tilted slightly back and to her right, holding a white pen in her raised right hand with her index finger resting against her lower lip. She opens her eyes, lowers her head and right hand toward the desk surface, and gazes downward while beginning to speak in clear, measured Mandarin with a calm, professional tone, saying, <d>[Chinese] 还有我们的专题，</d> She pauses briefly while looking down at the desk and moving her right hand slightly, then continues at a steady pace, <d>[Chinese] 下个礼拜的专题呢是《青美气报》的五周年追踪报道。</d> As she finishes the sentence, she raises her head and eyes to look directly forward, straightening her posture slightly before her lips part softly as the clip ends. Throughout the scene, a subtle, low-volume ambient room tone underlies her close-mic'd voice.\n\noverall_soundscape:\nLow indoor room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "还有我们的专题，",
    "下个礼拜的专题呢是《青美气报》的五周年追踪报道。"
   ],
   "order": 10,
   "people": 1,
   "scene": "new",
   "gain": 0.2213
  },
  {
   "id": "B174",
   "ratio": 1.7916666666666667,
   "title": [
    "Gaze Transfer to a New Character",
    "跨人物视线迁移"
   ],
   "desc": [
    "A man’s downward glance sets the timing for a woman waiting by a courtyard gate.",
    "借原片男子垂下视线的节奏，表现红门前女子从望向远处到低头的神情变化。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/B174.jpg",
   "file": "media/B174.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B174-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/B174-v1.jpg",
     "kind": "video",
     "src": "inputs/B174-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>. The subject’s motion, expressions, and timing follow the sole mapped performer in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video is a single steady medium shot of <Subject 1> standing in a courtyard beside a weathered red wooden door. <Subject 1>'s appearance is defined by <Picture 1>, while the performance timing and expression changes are transferred from the sole performer in <Video 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. Performance from the mapped source performer in <Video 1>: the sole performer's gaze direction, expression, lowered-eye action, brief lip movement, and settling rhythm are transferred to <Subject 1> without carrying over the video's appearance or setting.\n<Video 1> (whole-video camera and temporal structure): fully_preserved - the camera framing, continuous shot structure, and temporal pacing specified in detailed_description are followed.\n\ndetailed_description:\nThe target video is a realistic cinematic drama scene shot in natural daylight with a single unbroken take.\n[Shot 1] A steady medium shot frames <Subject 1>, the middle-aged woman whose appearance comes from <Picture 1>, in the center-left of an outdoor courtyard. She stands beside a weathered red wooden door whose paint is faded and streaked, with a round metal pull-ring visible near the door seam. On the pale wall to her left, a red-and-gold vertical banner with Chinese characters hangs flat above a rough stone base. The background opens to a paved courtyard, with leafy plants in dark containers, a low wooden bucket, and another wooden bucket beside it on the light stone floor. Soft even daylight reveals the textures of wall, door, plants, and cloth without harsh shadows. <Subject 1> begins with her head turned slightly to one side and her eyes fixed off-frame; her brow carries a faint worried crease, and her lips are slightly parted. She maintains this off-side gaze for an initial quiet beat, her shoulders almost still, with only subtle breathing and small facial movement. Then her gaze shifts: the eyes drop from the side toward the ground, her head follows with a restrained downward tilt, and the expression becomes quieter and less tense. As the lowered gaze arrives, her lips move briefly, then close. After that brief spoken beat, she continues to look down, letting her head remain lowered and her face settle into the final downward position. The camera holds the same medium framing throughout the 5.4-second shot, keeping the red door, banner, plants, buckets, and <Subject 1> in stable spatial relationship until the end.\n\noverall_soundscape:\nQuiet outdoor courtyard ambience with faint natural room tone and no prominent environmental or physical sound events.\n\nnon_diegetic_music:\nA slow, soft orchestral string score plays underneath, held at a restrained volume with little dynamic rise, preserving the somber, melancholic, and reflective mood.",
   "lines": [],
   "order": 13,
   "people": 1,
   "scene": "new",
   "gain": 0.7499
  },
  {
   "id": "X09",
   "ratio": 1.826086956521739,
   "title": [
    "Gaze Shift Between Keyframes",
    "首尾帧引导视线转移"
   ],
   "desc": [
    "A buzz draws a woman’s attention away from her phone. She gathers her shopping bag, stands up and bends over the flowers.",
    "听到嗡嗡声，女子的目光从手机移向花丛。她拎起购物袋，起身俯看花朵。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X09.jpg",
   "file": "media/X09.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X09-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X09-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 7.67-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a smooth continuous shot opens on <Picture 1>. A woman in a white blouse and long beige skirt sits next to a low white picket planter, looking at her phone. Blurred pink petals frame the foreground. A bee buzzes by the nearest dahlia. She looks up from the screen, turns toward the flowers and gets to her feet with her belongings held together. The camera follows her upward with one smooth tilt. She bends toward the bright blossoms as the buzzing grows closer, keeping her bag hanging clear of the leaves. Settle precisely on the bent posture, white shopping bag and flower arrangement of <Picture 2>.\n\noverall_soundscape:\nQuiet outdoor ambience, a passing bee close to the flowers, the soft rustle of a paper bag and leaves. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 73,
   "people": 1,
   "scene": "",
   "gain": 2.9174
  },
  {
   "id": "H02b",
   "ratio": 2.1904761904761907,
   "title": [
    "English Speech from a Portrait",
    "单人肖像与英语对白生成"
   ],
   "desc": [
    "She glances down at the records, then looks up and asks to hear the blue one.",
    "女子垂眼看看唱片，再抬头用英语说想听蓝色的那张。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/H02b.jpg",
   "file": "media/H02b.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/H02b-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with short glossy black waves, red lipstick, pearl studs and a dark dotted blouse in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> recommends a record in a small jazz shop. <Picture 1> defines the character's appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her facial features, red lip color, sculpted waves, pearl earrings and patterned collar from <Picture 1> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single locked-off eye-level shot lasts 5.17 seconds. A close portrait of <Subject 1> fills the right half of the frame. Two rows of record sleeves stand out of focus behind her on an oak shelf. Warm window light defines the waves in her black hair and the tiny pale dots on her dark collar. Her shoulders are relaxed. She faces slightly to the left of camera, with her red lips clearly visible and no objects between her and the lens.\n\nShe looks down toward a record below the frame. Her eyebrows lift as she recognizes it. She looks up at the customer and, at about the first second, <Subject 1> (S1) says in a low, polished English voice, <d>[English] Play the blue one for me.</d> Her lips meet on the opening consonant, round on the word blue, and close again briefly before me. She finishes by the fourth second and holds a quiet, expectant smile. The room stays still.\n\noverall_soundscape:\nSoft room tone with the faint patter of rain against a distant shop window.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Play the blue one for me."
   ],
   "order": 44,
   "people": 1,
   "scene": "",
   "gain": 0.2138
  },
  {
   "id": "P02",
   "ratio": 1.826086956521739,
   "title": [
    "Switch to a Lantern-Lit Corridor",
    "换成灯笼回廊"
   ],
   "desc": [
    "The scene shifts to a lantern-lit corridor. Both portraits and pose tracks stay the same.",
    "两张人像和两条骨架保持不变。场景换成灯笼回廊，粉衣女子伸手扶住朱柱。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P02.jpg",
   "file": "media/P02.mp4",
   "family": "RV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P02-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P02-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P02-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P02-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P02-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P02-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the woman with long straight dark hair in a sheer white outer robe over white layers. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera tracks backward as <Subject 1> and <Subject 2> hurry side by side along a covered palace walkway hung with red lanterns. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash, using <Picture 1> as the visual reference. Follow <Video 1> for walking briskly with her left forearm raised near the other woman's sleeve.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman with long straight dark hair in a sheer white outer robe over white layers, using <Picture 2> as the visual reference. Follow <Video 2> for hurrying beside the woman in pink as the long white layers move.\n\ndetailed_description:\nGlowing red lanterns line a long vermilion colonnade.\n[Shot 1] In a medium-full tracking shot at eye level, two young women in flowing traditional Chinese garments hurry side by side down a covered palace walkway hung with red lanterns, moving from right to left as the camera tracks backward ahead of them. <Subject 1> on the left has dark hair tied back with side-swept bangs and wears a layered robe that transitions from pale pink at the crossover bodice and long sleeves to deep crimson down the skirt, secured with a red waist ribbon. <Subject 2> on the right has long, straight black hair with the top section gathered in a dark hairpiece, and wears a sheer white outer robe over a solid white inner garment with a crossover collar. Massive vermilion posts support carved dark crossbeams above a polished stone floor. Two rows of large round red silk lanterns recede along the walkway, their warm light reflected in the paving. A cobalt evening sky is visible beyond the balustrade. The faces are softly lit, with warm highlights along the edges of the robes.\n\nAt the start of the clip, both women walk briskly forward while looking ahead and slightly to the left with furrowed brows, wide eyes, and slightly parted lips. The woman in pink holds her left forearm up near the right sleeve of the woman in white, keeping them close together as their long skirts and sheer sleeves billow behind them. As they round a corner formed by a square vermilion pillar on the left, the woman in pink reaches out with her right hand and places her palm and fingers lightly against the smooth red face of the pillar, steadying herself while peering cautiously into the space ahead. Both women slow their pace and come to a near stop beside the pillar, with a large red lantern glowing just behind them. The woman in white lets her arms hang loosely by her sides as her robes settle, maintaining a tense, watchful gaze toward the left alongside her companion. Throughout the entire clip, suspenseful instrumental background music plays continuously, characterized by a steady, pulsing rhythmic beat and high-pitched plucked string notes over sustained, low atmospheric tones, with no dialogue or footsteps audible.\n\noverall_soundscape:\nNo footsteps are audible.\n\nnon_diegetic_music:\nSuspenseful instrumental music with a pulsing beat and high plucked strings over low sustained tones.",
   "lines": [],
   "order": 6,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "F-01",
    "dimension": "scene",
    "cn": "灯下回廊",
    "en": "Lantern passage",
    "changed": []
   },
   "gain": 0.4571
  },
  {
   "id": "J-03",
   "ratio": 2.4,
   "title": [
    "Use One Shared Pose Track",
    "合并为一条骨架"
   ],
   "desc": [
    "A single pose video guides both figures. The woman approaches the man as his cloak lifts in the breeze.",
    "两个人的骨架合在同一段视频里，女子从左侧走近，男人驻足，衣角随风扬起。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/J-03.jpg",
   "file": "media/J-03.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/J-03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/J-03-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/J-03-v1.jpg",
     "kind": "video",
     "src": "inputs/J-03-v1.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and follow the posture and movement of the figure on the left at the start in <Video 1>.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and follow the posture and movement of the figure on the right at the start in <Video 1>.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> among tall grass. In the shared pose sequence <Video 1>, <Subject 1> follows the figure on the left at the start, and <Subject 2> follows the figure on the right at the start.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow the figure on the left at the start in <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow the figure on the right at the start in <Video 1> for standing still as the woman approaches.\n\ndetailed_description:\nThe outdoor scene maintains its soft, natural look.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, standing in a grassy field. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Tall, wind-blown beige grass occupies the foreground, rising to their knees, while an out-of-focus green hillside with sparse bushes and distant white structures fills the background under soft, diffused daylight.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 11,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "skeleton",
    "cn": "两张人像和动作来源相同。A 为每人单独输入一条骨架视频，B 把两人的骨架合在一条视频里。",
    "en": "Both versions use the same portraits and motion. A uses a separate pose video for each person. B combines both poses in one video."
   },
   "gain": 0.5689
  },
  {
   "id": "P01",
   "ratio": 2.4,
   "title": [
    "Switch to a Peach Grove at Dawn",
    "换成晨光桃林"
   ],
   "desc": [
    "She walks through a peach grove to meet the man in black. Both portraits and pose tracks stay the same.",
    "两张人物图和两条骨架保持不变，粉衣女子穿过桃林，抬头望向黑衣男子。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P01.jpg",
   "file": "media/P01.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P01-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P01-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P01-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P01-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P01-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> in a flowering peach orchard. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nLow sunlight filters through a canopy of pale pink blossoms.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, on a grassy path in a flowering peach orchard. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. A bank of tall grass ripples across the lower edge of the frame. Dark, crooked peach branches laden with pale pink flowers arch above the couple. Rows of trees in bloom recede into the softly focused distance behind them. Warm early sunlight glows through the blossoms, catching a few drifting petals and the edges of their hair. Their faces are clear against the pale backdrop.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 14,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "scene",
    "cn": "桃林晨光",
    "en": "Peach blossom morning",
    "changed": []
   },
   "gain": 0.5559
  },
  {
   "id": "P03",
   "ratio": 2.4,
   "title": [
    "Switch to an Alpine Lake",
    "换成雪山湖畔"
   ],
   "desc": [
    "The walk ends beside a turquoise lake, with snow-capped peaks beyond the water.",
    "女子沿湖畔走近男子，身后是碧蓝的湖水和雪峰。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P03.jpg",
   "file": "media/P03.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P03-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P03-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P03-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P03-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P03-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> beside a turquoise mountain lake. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nCrisp morning light gives the landscape a clear blue cast.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, on a grassy path beside a turquoise mountain lake. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Slender golden grass bends in the breeze at their knees. Behind the pair a broad expanse of still turquoise water fills the middle distance. A jagged ridge of snow-covered peaks rises above the far shore. Crisp sunlight from the side outlines the two profiles against the blue water, with gentle reflected light on both faces.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 15,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "scene",
    "cn": "雪峰碧湖",
    "en": "Glacial lake",
    "changed": []
   },
   "gain": 0.507
  },
  {
   "id": "P04",
   "ratio": 1.826086956521739,
   "title": [
    "Switch to a Ginkgo Walkway",
    "换成银杏木廊"
   ],
   "desc": [
    "The same two pose sequences guide the pair along a wooden walkway lined with golden ginkgo trees.",
    "保留两人姿态和人像，将走廊换到金黄的银杏林边。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P04.jpg",
   "file": "media/P04.mp4",
   "family": "RV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P04-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P04-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P04-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P04-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P04-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P04-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the woman with long straight dark hair in a sheer white outer robe over white layers. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera tracks backward as <Subject 1> and <Subject 2> hurry side by side along an open wooden gallery in a golden ginkgo grove. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash, using <Picture 1> as the visual reference. Follow <Video 1> for walking briskly with her left forearm raised near the other woman's sleeve.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman with long straight dark hair in a sheer white outer robe over white layers, using <Picture 2> as the visual reference. Follow <Video 2> for hurrying beside the woman in pink as the long white layers move.\n\ndetailed_description:\nSoft autumn sun turns the leaves beyond the gallery a vivid gold.\n[Shot 1] In a medium-full tracking shot at eye level, two young women in flowing traditional Chinese garments hurry side by side down an open wooden gallery in a golden ginkgo grove, moving from right to left as the camera tracks backward ahead of them. <Subject 1> on the left has dark hair tied back with side-swept bangs and wears a layered robe that transitions from pale pink at the crossover bodice and long sleeves to deep crimson down the skirt, secured with a red waist ribbon. <Subject 2> on the right has long, straight black hair with the top section gathered in a dark hairpiece, and wears a sheer white outer robe over a solid white inner garment with a crossover collar. An open arcade of dark timber posts and beams frames a courtyard filled with golden ginkgo trees. Beyond the low railing, a dense canopy of fan-shaped yellow leaves glows in the afternoon sun. Dappled light falls across the long floorboards and a scattering of fallen leaves. The two faces are evenly lit by daylight reflected from the courtyard.\n\nAt the start of the clip, both women walk briskly forward while looking ahead and slightly to the left with furrowed brows, wide eyes, and slightly parted lips. The woman in pink holds her left forearm up near the right sleeve of the woman in white, keeping them close together as their long skirts and sheer sleeves billow behind them. As they round a corner formed by a square dark timber post on the left, the woman in pink reaches out with her right hand and places her palm and fingers lightly against the dark wood of the post, steadying herself while peering cautiously into the space ahead. Both women slow their pace and come to a near stop beside the pillar, with yellow leaves visible just beyond its edge. The woman in white lets her arms hang loosely by her sides as her robes settle, maintaining a tense, watchful gaze toward the left alongside her companion. Throughout the entire clip, suspenseful instrumental background music plays continuously, characterized by a steady, pulsing rhythmic beat and high-pitched plucked string notes over sustained, low atmospheric tones, with no dialogue or footsteps audible.\n\noverall_soundscape:\nNo footsteps are audible.\n\nnon_diegetic_music:\nSuspenseful instrumental music with a pulsing beat and high plucked strings over low sustained tones.",
   "lines": [],
   "order": 17,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "F-01",
    "dimension": "scene",
    "cn": "银杏长廊",
    "en": "Ginkgo gallery",
    "changed": []
   },
   "gain": 0.507
  },
  {
   "id": "P07",
   "ratio": 2.4,
   "title": [
    "New Portrait in White",
    "换白衣女子人像"
   ],
   "desc": [
    "The woman in white follows the original walk through tall grass. The second portrait and both pose inputs stay fixed.",
    "白衣女子沿原先的步态走过长草，男子的参考图与两条骨架不变。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P07.jpg",
   "file": "media/P07.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P07-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P07-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P07-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P07-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P07-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P07-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with long straight black hair in flowing white robes. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> among tall grass. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman with long straight black hair in flowing white robes, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nThe outdoor scene maintains its soft, natural look.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, standing in a grassy field. The woman wears a gauzy white outer robe over a white crossover dress. A small silver ornament holds the upper section of her long, straight black hair in place. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Tall, wind-blown beige grass occupies the foreground, rising to their knees, while an out-of-focus green hillside with sparse bushes and distant white structures fills the background under soft, diffused daylight.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her long hair and the gauzy layers of her white sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 18,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "portrait",
    "cn": "白衣长发",
    "en": "White chiffon",
    "changed": [
     1
    ]
   },
   "gain": 0.6607
  },
  {
   "id": "P09",
   "ratio": 2.4,
   "title": [
    "New Portrait in Gray",
    "换灰袍男子人像"
   ],
   "desc": [
    "The man in the meadow wears a pale grey robe. The woman, the setting and both pose sequences stay the same.",
    "草地中静候的男子换成了浅灰长袍的形象。女子、场景和两条姿态输入保持不变。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P09.jpg",
   "file": "media/P09.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P09-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P09-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P09-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P09-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P09-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P09-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with dark hair tied in a topknot and pale gray layered robes. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> among tall grass. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with dark hair tied in a topknot and pale gray layered robes, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nThe outdoor scene maintains its soft, natural look.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, standing in a grassy field. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a pale gray robe with subtle embroidery over a slate-gray crossover collar and a white inner layer. His black hair is drawn into a high topknot held by a small silver band. Tall, wind-blown beige grass occupies the foreground, rising to their knees, while an out-of-focus green hillside with sparse bushes and distant white structures fills the background under soft, diffused daylight.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, the pale outer edges of his robe stirring slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 19,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "portrait",
    "cn": "银冠灰袍",
    "en": "Silver topknot",
    "changed": [
     2
    ]
   },
   "gain": 0.6166
  },
  {
   "id": "P05",
   "ratio": 2.4,
   "title": [
    "Switch to a Lavender Field",
    "换成暮色花田"
   ],
   "desc": [
    "A woman walks through rows of lavender and looks up at the man waiting on the path. The sun sets between them.",
    "女子穿过薰衣草花田，抬头望向等在小路上的男子。夕阳正落在两人之间。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P05.jpg",
   "file": "media/P05.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P05-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P05-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P05-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P05-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P05-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P05-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> below a violet evening sky in a field of lavender. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nWarm sunset light rakes across broad bands of purple flowers.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, on a grassy path below a violet evening sky in a field of lavender. The woman wears a flowing salmon-pink dress with translucent layered sleeves and floral embroidery at the waist, her long black hair partially tied up with a dark ornament. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Tufts of long grass stir beside the path in the foreground. Rows of deep purple lavender roll away across the hillside, converging on the distant silhouette of a single cypress. A narrow band of amber sunset light under the violet sky catches the edges of their hair and clothing. Their faces remain clearly visible in the soft reflected light.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the sheer layers of her pink sleeves flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 20,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "scene",
    "cn": "暮色花田",
    "en": "Lavender at sunset",
    "changed": []
   },
   "gain": 0.6683
  },
  {
   "id": "P06",
   "ratio": 1.826086956521739,
   "title": [
    "Switch to an Aquarium Tunnel",
    "换成水族馆长廊"
   ],
   "desc": [
    "Fish pass behind the glass as the woman in pink takes her companion’s arm. She steadies herself against a pillar and they stop to look ahead.",
    "鱼群游过玻璃长廊。粉衣女子拉住同伴，伸手扶柱，两人停下来向前张望。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P06.jpg",
   "file": "media/P06.mp4",
   "family": "RV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P06-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P06-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P06-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P06-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P06-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P06-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the woman with long straight dark hair in a sheer white outer robe over white layers. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera tracks backward as <Subject 1> and <Subject 2> hurry side by side along a blue glass passage through a vast aquarium. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman in a layered robe transitioning from pale pink to crimson, secured with a red sash, using <Picture 1> as the visual reference. Follow <Video 1> for walking briskly with her left forearm raised near the other woman's sleeve.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman with long straight dark hair in a sheer white outer robe over white layers, using <Picture 2> as the visual reference. Follow <Video 2> for hurrying beside the woman in pink as the long white layers move.\n\ndetailed_description:\nRippling turquoise light plays over the passage walls.\n[Shot 1] In a medium-full tracking shot at eye level, two young women in flowing traditional Chinese garments hurry side by side down a blue glass passage through a vast aquarium, moving from right to left as the camera tracks backward ahead of them. <Subject 1> on the left has dark hair tied back with side-swept bangs and wears a layered robe that transitions from pale pink at the crossover bodice and long sleeves to deep crimson down the skirt, secured with a red waist ribbon. <Subject 2> on the right has long, straight black hair with the top section gathered in a dark hairpiece, and wears a sheer white outer robe over a solid white inner garment with a crossover collar. Floor-to-ceiling glass panels separate the passage from a vast turquoise tank. A school of silver fish glides past a reef visible behind the glass. Square pale stone columns divide the windows at regular intervals. Wavering bands of blue light fall across the smooth stone floor while soft light from above illuminates both faces.\n\nAt the start of the clip, both women walk briskly forward while looking ahead and slightly to the left with furrowed brows, wide eyes, and slightly parted lips. The woman in pink holds her left forearm up near the right sleeve of the woman in white, keeping them close together as their long skirts and sheer sleeves billow behind them. As they round a corner formed by a square pale stone pillar on the left, the woman in pink reaches out with her right hand and places her palm and fingers lightly against the pale stone face of the pillar, steadying herself while peering cautiously into the space ahead. Both women slow their pace and come to a near stop beside the pillar, with a blue window immediately beyond it. The woman in white lets her arms hang loosely by her sides as her robes settle, maintaining a tense, watchful gaze toward the left alongside her companion. Throughout the entire clip, suspenseful instrumental background music plays continuously, characterized by a steady, pulsing rhythmic beat and high-pitched plucked string notes over sustained, low atmospheric tones, with no dialogue or footsteps audible.\n\noverall_soundscape:\nNo footsteps are audible.\n\nnon_diegetic_music:\nSuspenseful instrumental music with a pulsing beat and high plucked strings over low sustained tones.",
   "lines": [],
   "order": 21,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "F-01",
    "dimension": "scene",
    "cn": "水下长廊",
    "en": "Underwater passage",
    "changed": []
   },
   "gain": 0.5248
  },
  {
   "id": "P15",
   "ratio": 2.4,
   "title": [
    "New Pair and Lakeside Setting",
    "换两张人像与湖畔场景"
   ],
   "desc": [
    "Below the snowy peaks, a woman in blue walks toward a man in glasses. They face each other in the lakeside grass.",
    "雪峰下，穿蓝裙的女子走向湖边戴眼镜的男子。两人停在风吹过的草丛里。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P15.jpg",
   "file": "media/P15.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P15-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P15-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P15-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P15-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P15-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P15-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with a high ponytail and a pale blue dress with puffed sleeves. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man in round eyeglasses and a tailored dark teal suit. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> beside a turquoise mountain lake. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman with a high ponytail and a pale blue dress with puffed sleeves, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man in round eyeglasses and a tailored dark teal suit, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nCrisp morning light gives the landscape a clear blue cast.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, on a grassy path beside a turquoise mountain lake. The woman wears a pale blue dress with short puffed sleeves and a fitted waist, with a narrow white handbag strap on her shoulder. Her dark hair is tied back in a high ponytail. The man has short, neatly parted dark hair and thin round glasses. He wears a dark teal three-piece suit with a white shirt and a patterned tie. Slender golden grass bends in the breeze at their knees. Behind the pair a broad expanse of still turquoise water fills the middle distance. A jagged ridge of snow-covered peaks rises above the far shore. Crisp sunlight from the side outlines the two profiles against the blue water, with gentle reflected light on both faces.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her ponytail and the light skirt of her blue dress flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, the hem of his suit jacket stirring slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 22,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "joint",
    "cn": "湖畔相遇",
    "en": "A lakeside meeting",
    "changed": [
     1,
     2
    ]
   },
   "gain": 0.5129
  },
  {
   "id": "P11",
   "ratio": 2.4,
   "title": [
    "New Portrait with a Silver Crown",
    "换银冠女子人像"
   ],
   "desc": [
    "A woman in a silver headdress walks through the tall grass. Her smile fades as she comes to a stop before the man.",
    "戴银花发冠的女子穿过高草，笑意渐渐收起。男子站在原处等她走近。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/P11.jpg",
   "file": "media/P11.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/P11-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/P11-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/P11-v1.jpg",
     "subject": 1,
     "kind": "video",
     "src": "inputs/P11-v1.mp4",
     "role": "pose"
    },
    {
     "num": 2,
     "still": "inputs/P11-v2.jpg",
     "subject": 2,
     "kind": "video",
     "src": "inputs/P11-v2.mp4",
     "role": "pose"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with a silver floral headdress and a dark green gown. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] The camera moves slowly right as <Subject 1> approaches <Subject 2> among tall grass. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman with a silver floral headdress and a dark green gown, using <Picture 1> as the visual reference. Follow <Video 1> for walking slowly toward the man and straightening to face him.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the man with long dark hair and a silver headpiece, wearing a black and silver robe and a patterned cloak, using <Picture 2> as the visual reference. Follow <Video 2> for standing still as the woman approaches.\n\ndetailed_description:\nThe outdoor scene maintains its soft, natural look.\n[Shot 1] An eye-level wide shot frames <Subject 1>, a young woman on the left, and <Subject 2>, a young man on the right, standing in a grassy field. The woman wears a dark moss-green gown with leaf-shaped decorations along the neckline. A large silver flower with fine chains crowns her half-up black hair. The man wears a black and silver robe with a patterned metallic-looking cloak over his shoulders, a wide black belt, and a silver headpiece over his long dark hair. Tall, wind-blown beige grass occupies the foreground, rising to their knees, while an out-of-focus green hillside with sparse bushes and distant white structures fills the background under soft, diffused daylight.\n\nAt the start of the clip, the woman walks slowly toward the man in right profile with her head tilted downward and a slight smile. As she approaches, she lifts her head and straightens her posture, bringing her gaze up to meet his while maintaining a gentle, composed expression. Her loose hair and the folds of her dark green gown flutter backward in the breeze. The man stands stationary facing her in left profile, holding his left hand in a loose fist at his side while watching her steadily with a calm, neutral expression, his cloak and hair swaying slightly in the wind. Throughout the clip, the camera tracks slowly to the right, keeping both subjects centered as the background shifts gradually behind them. \n\nThe audio features a gentle, melancholic instrumental score played on plucked strings and sustained orchestral pads, accompanied continuously by the soft, steady rustling of wind through the grass.\n\noverall_soundscape:\nThe wind rustles steadily through the grass.\n\nnon_diegetic_music:\nA gentle, melancholic instrumental score with plucked strings and sustained orchestral pads.",
   "lines": [],
   "order": 23,
   "people": 2,
   "scene": "",
   "variation": {
    "base": "D-03",
    "dimension": "portrait",
    "cn": "银花发冠",
    "en": "Silver petals",
    "changed": [
     1
    ]
   },
   "gain": 0.7413
  },
  {
   "id": "C04",
   "ratio": 2.1904761904761907,
   "title": [
    "Phone Dialogue from a Portrait",
    "人像引导通话生成"
   ],
   "desc": [
    "As the taillights recede in the rain, a man calls from a bus shelter to ask if the last bus has gone.",
    "尾灯在雨中渐渐远去，候车亭里的男子举着电话，问末班车是否已经开走。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/C04.jpg",
   "file": "media/C04.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/C04-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with tousled dark hair, a mustache and short beard, wearing a blue and mustard plaid shirt over a white T-shirt in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> calls from a rain-soaked bus shelter as red tail lights recede. <Picture 1> defines the caller’s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His face, mustache, beard, hair and layered plaid shirt follow <Picture 1> throughout the shot.\n\ndetailed_description:\nWet pavement reflects amber streetlights and deep blue shop light in a realistic night exterior.\n[Shot 1] The camera sits under the shelter roof, facing <Subject 1> in a tight chest-up view. His dark hair, short beard and open plaid shirt match <Picture 1>. A warm ceiling fixture lights his eyes and mouth. His right hand holds a black phone flat against his right ear. The bottom of the phone rests beside his jaw, leaving his lips in full view. A narrow metal post separates his shoulder from the street at frame right. Beyond the post two red tail lights recede into a soft streak of reflections. Rain beads slide down the glass panel behind his head.\n\nFor the first half second he watches the red lights move away. A low wash of tires on water fades into the distance. His brow tightens. He leans an inch forward, looking down the road past the camera. <Subject 1> (S1) asks into the phone in a hurried, breathless voice, <d>[Chinese] 喂，末班车开走了吗？</d> His lips part for the greeting and close for an instant. His jaw moves visibly as he asks the question, his pitch rising on the final syllable. His hand stays beside his ear throughout. The question ends before the fourth second. Only his side of the call is heard.\n\nHe closes his mouth and listens, his gaze still on the empty road. A line of blue light passes across the wet edge of the roof, and the red reflections grow faint in the distance. The shot stays fixed on the slight crease between his eyebrows. His shoulders sink as a final trickle of water falls from the eave beside him.\n\noverall_soundscape:\nRain patters continuously on the metal canopy above a soft, distant wash of wet road noise.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "喂，末班车开走了吗？"
   ],
   "order": 25,
   "people": 1,
   "scene": "",
   "gain": 0.3802
  },
  {
   "id": "T11",
   "ratio": 1.826086956521739,
   "title": [
    "Text-to-Video with a Speaking Mechanic",
    "文本生成修车动作与对白"
   ],
   "desc": [
    "A mechanic looks up, promises to finish in fifteen minutes and gets back to work.",
    "修车师傅从摩托车旁抬起头，答应再过十五分钟就能修好，随即低头继续干活。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/T11.jpg",
   "file": "media/T11.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady shoulder-level close-up shows a young East Asian mechanic (S1) with a streak of grease on his temple and dark blue coveralls. A blurred motorcycle and hanging tools fill the cool grey garage behind him. Warm light from an open door falls across his face.\n\nHe looks up from his work, takes a quick breath and says confidently in Mandarin, <d>[Chinese] 再给我十五分钟，马上就好。</d> His jaw drops clearly on the stressed syllables. He gives a quick nod, lowers his gaze and goes back to work.\n\noverall_soundscape:\nA low fan hum and a small metallic clink near the end.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "再给我十五分钟，马上就好。"
   ],
   "order": 26,
   "people": 1,
   "scene": "",
   "gain": 0.2213
  },
  {
   "id": "T09",
   "ratio": 2.1904761904761907,
   "title": [
    "Stadium Dialogue from Text",
    "文本生成英语双人对话与欢呼声"
   ],
   "desc": [
    "Two supporters exchange a hurried question and answer before the stadium erupts in cheers.",
    "看台上，男球迷问还剩多少时间。女球迷喊出「两分钟」，随即响起满场欢呼。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/T09.jpg",
   "file": "media/T09.mp4",
   "family": "T2VA",
   "seconds": 5.875,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady shoulder-level two-shot frames two adult football fans in a stadium. A bearded man (S1) in a green jersey on the left looks at a woman (S2) wearing a striped scarf on the right. Stadium lights illuminate both faces, with rows of supporters softly out of focus behind them.\n\nThe man asks in a low, anxious British English voice, <d>[English] How much time have we got?</d> He closes his lips. The woman glances up at the field, turns to him and shouts in a bright British English voice, <d>[English] Two minutes! Come on!</d> Both look toward the pitch as the stadium erupts in cheers.\n\noverall_soundscape:\nA low crowd murmur gives way to a roar of excitement and scattered applause at the end.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "How much time have we got?",
    "Two minutes! Come on!"
   ],
   "order": 27,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.881
  },
  {
   "id": "U01a",
   "ratio": 2.4,
   "title": [
    "Text-Guided Speech and Gaze",
    "文本生成读信与说话动作"
   ],
   "desc": [
    "An older woman looks up from a letter to reassure the girl sitting across from her.",
    "老人读完信，抬头安慰面前的女孩。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/U01a.jpg",
   "file": "media/U01a.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A still, eye-level close-up frames an elderly Chinese woman (S1) in a navy cotton jacket on a sunlit balcony. Her silver hair is swept into a bun. An open letter rests below the frame. Soft reflected light illuminates the fine lines around her eyes and mouth.\n\nShe finishes reading in silence, raises her gaze to someone beside the camera and says in a warm, measured Mandarin voice, <d>[Chinese] 别担心，妈妈一切都好。</d> Her lips close briefly between the two phrases. As the last vowel ends, she closes her mouth, nods once and smiles.\n\noverall_soundscape:\nQuiet courtyard ambience with a soft flutter of paper at the start.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "别担心，妈妈一切都好。"
   ],
   "order": 30,
   "people": 1,
   "scene": "",
   "gain": 0.2951
  },
  {
   "id": "K07b",
   "ratio": 2.0454545454545454,
   "title": [
    "Camera Handling from a Last Frame",
    "尾帧引导摄像机操作"
   ],
   "desc": [
    "A young man opens the camcorder’s side screen. The hinge clicks, followed by a short electronic beep.",
    "年轻人翻开摄像机的侧屏。铰链咔哒一响，随后传来一声短促的电子提示音。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/K07b.jpg",
   "file": "media/K07b.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/K07b-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 7.54-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a locked eye-level medium shot looks past the soft profile of a man in a brown shirt at left. A young man with straight black bangs and a fine striped white shirt sits in focus to the right. Warm daylight filters through a woven blind behind a potted plant and wooden shelves. At first he holds a vintage black camcorder at chest height, looking down at its closed side panel. He pulls the side screen outward with his fingers until the hinge clicks. A brief electronic beep follows. He slowly tilts the camcorder upright, bringing the viewfinder near his chin and holding the open screen to the right. Both men silently study the device. The final composition matches <Picture 1> with the young man’s head inclined and the older man watching from the foreground.\n\noverall_soundscape:\nFaint indoor room tone and quiet plastic handling sounds give way to one distinct hinge click and a short high electronic beep.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 31,
   "people": 2,
   "scene": "",
   "gain": 1.5668
  },
  {
   "id": "U02a",
   "ratio": 2.4,
   "title": [
    "Text-Guided Speech and Bird Calls",
    "文本生成对白与雁鸣"
   ],
   "desc": [
    "A wildlife photographer hears geese in the distance. The flock has returned a month early.",
    "湖畔的观鸟屋里，摄影师听见远处的雁叫，轻声说雁群提前了一个月回来。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/U02a.jpg",
   "file": "media/U02a.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] In a static medium close-up inside a wooden bird hide, a Black male wildlife photographer (S1) in a khaki field jacket faces slightly left of the lens. He wears a pair of binoculars on a neck strap. Through a narrow window behind him, a lake glows in the last light of the day.\n\nHe listens to a distant flock of geese, raises his eyebrows and says softly in a clear, resonant American English voice, <d>[English] They came back a month early.</d> His lips come together distinctly on back and month. He pauses with his mouth closed and looks toward the lake.\n\noverall_soundscape:\nA few distant goose calls at the beginning fade into quiet wind in the reeds.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "They came back a month early."
   ],
   "order": 32,
   "people": 1,
   "scene": "",
   "gain": 1.6406
  },
  {
   "id": "K02b",
   "ratio": 2.1904761904761907,
   "title": [
    "Speech and Waves from a First Frame",
    "首帧引导对白与海浪声生成"
   ],
   "desc": [
    "A woman asks her companion if he can hear the waves. The surf swells as she turns back to the sea.",
    "她问身旁的人有没有听见海浪。浪声渐强，她微笑着转头望向海面。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/K02b.jpg",
   "file": "media/K02b.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/K02b-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a locked medium close-up opens on <Picture 1>. A woman (S1) with curly bangs, a dark ponytail and a red and white striped shirt sits outdoors against softly blurred pale coastal rocks. A man in red on the far right looks down. She angles her face a little toward the camera and asks in a light, relaxed female Mandarin voice, <d>[Chinese] 你听见海浪的声音了吗？</d> She closes her lips on finishing the question. A wave breaks off screen and the sound surges. She looks out to the left, smiling quietly as the wave recedes. The man listens in silence throughout. A breeze moves only the loose ends of her curls.\n\noverall_soundscape:\nA soft sea breeze surrounds the pair. One wave breaks after the question, followed by the hiss of receding water.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你听见海浪的声音了吗？"
   ],
   "order": 33,
   "people": 2,
   "scene": "",
   "gain": 0.507
  },
  {
   "id": "H12b",
   "ratio": 2.1904761904761907,
   "title": [
    "Portrait-Guided Greeting",
    "人像引导迎宾对白"
   ],
   "desc": [
    "An usher tells a guest when the theater doors will open.",
    "引座员微笑着告诉客人，剧场还有五分钟开门。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/H12b.jpg",
   "file": "media/H12b.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/H12b-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with short layered dark hair, a black uniform jacket, a white shirt and a dark tie in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> announces the opening time in a theater foyer. <Picture 1> defines the character's appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her face, short layered hair, white collar, dark tie and tailored jacket from <Picture 1> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single locked-off eye-level shot lasts 5.17 seconds. A steady close-up frames <Subject 1> in the foyer of a small theater. A burgundy velvet curtain and a row of warm globe lights are softly blurred behind her. Natural light from a side window catches one cheek. Her jacket lapels and dark tie remain visible. She faces a guest standing just beyond the lens, with her mouth fully in view.\n\nShe listens in silence for the first second, then her eyebrows lift and she offers a polite smile. <Subject 1> (S1) says clearly in a poised, professional English voice, <d>[English] The doors open in five minutes.</d> Her lips round on doors and come together on the first syllable of minutes. She finishes by the fourth second. She closes her lips and gives a single, small nod, maintaining eye contact until the shot ends.\n\noverall_soundscape:\nLow indoor room tone, with muffled footsteps on a carpeted floor well behind the speaker.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "The doors open in five minutes."
   ],
   "order": 36,
   "people": 1,
   "scene": "",
   "gain": 0.3673
  },
  {
   "id": "U05a",
   "ratio": 2.4,
   "title": [
    "Spanish Greeting from Text",
    "文本生成西班牙语问候"
   ],
   "desc": [
    "A host greets her guests in Spanish, pauses and asks whether they need a table for two.",
    "餐厅迎宾用西语道晚安，停顿后问客人是不是需要两人桌。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/U05a.jpg",
   "file": "media/U05a.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A static eye-level medium close-up shows a Latina hostess (S1) in a cream shirt and a brown linen apron, lit by warm lamps in a small restaurant. A row of wine glasses sparkles behind her. She looks directly at the guests just beside the camera.\n\nShe inclines her head and addresses them in clear, friendly Spanish, <d>[Spanish] Buenas noches. ¿Una mesa para dos?</d> She closes her lips briefly after the greeting. Her eyebrows lift on the question and she finishes with a closed-mouth smile, waiting for an answer.\n\noverall_soundscape:\nSoft restaurant room tone, with the light clink of a glass after the question.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Buenas noches. ¿Una mesa para dos?"
   ],
   "order": 38,
   "people": 1,
   "scene": "",
   "gain": 2.6915
  },
  {
   "id": "B106",
   "ratio": 2.0,
   "title": [
    "Clothing Transfer from a Reference",
    "服装参考控制"
   ],
   "desc": [
    "A cropped reference supplies the striped shirt. The camera tilts down as waves break along the shore.",
    "参考图给出条纹衬衫和肩部。镜头随海浪声从侧脸缓缓下摇。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B106.jpg",
   "file": "media/B106.mp4",
   "family": "R2VA",
   "seconds": 9.417,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B106-i1.webp",
     "role": "clothing",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>. The visible upper-body framing is retained.\n\nsummary:\n[reference generation] The target video shows <Subject 1> sitting by the water in profile, gazing toward the horizon. <Picture 1> provides the visible upper-body appearance of <Subject 1>, while the surrounding scene, lower body, sandals, and ocean background are generated from the task description.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The task retains the seated pose, generated lower body, and water setting beyond the reference crop.\n\ndetailed_description:\nThe target video uses a soft, naturalistic cinematic style with gentle outdoor light and a calm coastal atmosphere.\n[Shot 1] The shot opens on <Subject 1>, a woman seated by the water with her face in profile, gazing thoughtfully toward the horizon. Her upper-body appearance follows <Picture 1>. The camera slowly tilts downward, revealing her bare arms and legs. Her feet remain visible within the existing framing. Behind her, a calm ocean with distant hazy mountains remains softly out of focus throughout the shot, with gentle movement in the water. The lighting is soft and natural.\nNo speech or vocalization is audible in this shot.\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 40,
   "people": 1,
   "scene": "",
   "gain": 2.2646
  },
  {
   "id": "E5-03",
   "ratio": 1.826086956521739,
   "title": [
    "Two Portraits with a Music Track",
    "双人外观与配乐控制"
   ],
   "desc": [
    "The camera moves past tall grass to reveal two figures beneath the battlements, accompanied by the supplied score.",
    "镜头掠过前景的高草，城墙下的两人抬头望向远处，鼓点与弦乐来自参考配乐。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/E5-03.jpg",
   "file": "media/E5-03.mp4",
   "family": "RA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/E5-03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/E5-03-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 3.46,
     "wave": [
      77,
      75,
      71,
      77,
      78,
      67,
      73,
      67,
      64,
      61,
      53,
      58,
      100,
      86,
      79,
      81,
      87,
      88,
      71,
      73,
      73,
      84,
      84,
      87,
      75,
      77,
      80,
      71,
      74,
      68,
      75,
      72,
      63,
      65,
      76,
      89,
      70,
      75,
      78,
      86,
      71,
      64,
      65,
      76,
      75,
      87,
      78,
      68,
      71,
      68,
      60,
      77,
      78,
      68,
      63,
      74,
      60,
      93,
      82,
      83,
      82,
      77,
      80,
      88,
      78,
      82,
      79,
      80,
      84,
      71,
      66,
      70
     ],
     "kind": "audio",
     "src": "inputs/E5-03-a1.wav",
     "role": "music",
     "gain": 0.7674
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is man in a black vest over a light grey patterned robe, with appearance guided by <Picture 1>.\n<Subject 2> is woman in a light blue embroidered dress, with appearance guided by <Picture 2>.\n<Audio 1> is the synchronized music layer from the target shot.\n\nsummary:\n[reference generation + audio reuse] A cinematic, eye-level medium shot captures <Subject 1> and <Subject 2> standing outside a stone fortress wall under an overcast sky. The camera slowly tracks to the right, revealing a stone statue and a traditional building in the background while <Audio 1> plays.\n\nretention_analysis:\n<Subject 1>: fully_preserved - use the referenced appearance in the target scene.\n<Subject 2>: fully_preserved - use the referenced appearance in the target scene.\n<Audio 1>: partially_copy - copy this layer at its original time in the target mix.\n\ndetailed_description:\nThe target video is a cinematic, eye-level medium shot with a cool, dark-blue color palette and a tense, dramatic atmosphere.\n[Shot 1] The scene opens on <Subject 1> and <Subject 2> standing outside a tall, crenellated gray stone wall under an overcast, dark gray sky. <Subject 1>, a young man with long black hair tied in a high ponytail, wears a gray long-sleeved garment under a black vest with intricate silver-white patterns on the shoulders, a dark brown leather chest strap, a wide black belt, and a dark bow strapped to his back. He stands in left profile, looking slightly upward with a serious, calm expression. To his right and slightly further back, <Subject 2>, a young woman with long black hair in a half-updo with dark ornaments and dangling silver-blue earrings, wears a light blue outer robe with subtle patterns over a white inner layer, tied at the waist with a patterned light blue and white sash. She also faces left, looking upward with a calm expression and slightly parted lips. The camera slowly tracks to the right, causing dry, tall grass in the foreground to pass across the frame from right to left. As the camera moves, the foreground grass clears from the left, revealing a large, dark stone statue of a mythical creature resting on the ground to the left of <Subject 1>, with a small yellow-and-red cylindrical object visible at the bottom left edge. A multi-tiered traditional building featuring curved blue-tiled roofs rises on the far right. Throughout the shot, <Subject 1> and <Subject 2> turn their heads slightly toward their left as they continue gazing upward, while a gentle breeze stirs the foreground grass and the loose strands of their hair. <Audio 1> plays continuously, featuring dramatic, tense orchestral music with heavy, rhythmic drumbeats and sweeping strings, accompanied by the faint, continuous sound of blowing wind.\n\noverall_soundscape:\nThe faint, continuous sound of blowing wind is audible throughout the video, accompanying the orchestral score.\n\nnon_diegetic_music:\n<Audio 1> is directly reused as the complete audience-only score, consisting of dramatic, tense orchestral music with heavy, rhythmic drumbeats and sweeping strings.",
   "lines": [],
   "order": 46,
   "people": 2,
   "scene": "",
   "gain": 0.8318
  },
  {
   "id": "K09b",
   "ratio": 2.6842105263157894,
   "title": [
    "Speech Between Two Keyframes",
    "首尾帧引导说话口型"
   ],
   "desc": [
    "A listener raises her chin and repeats a question, moving between the two supplied frames.",
    "女子从闭口倾听到抬头追问，最后一个「呀」落在张口的尾帧。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/K09b.jpg",
   "file": "media/K09b.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/K09b-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/K09b-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 4.58-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, the static over-the-shoulder close-up begins on <Picture 1>. A young woman (S1) stands at right, facing a man in a black jacket in the left foreground. Her brown hair is tied back and she wears pearl earrings, a white collar and a light trench coat. She keeps her eyes on him, listening silently with her lips closed. A blurred passerby moves through the bright lobby behind her. She draws her eyebrows together, leans a little closer and raises her chin. In a surprised, clear female Mandarin voice she asks, <d>[Chinese] 你刚刚说什么呀？</d> She draws out the final open vowel as her brows rise, ending on the open mouth and lifted chin of <Picture 2>. The man remains silent.\n\noverall_soundscape:\nA light indoor murmur with soft passing footsteps in the distance.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你刚刚说什么呀？"
   ],
   "order": 47,
   "people": 2,
   "scene": "",
   "gain": 0.2851
  },
  {
   "id": "C11b",
   "ratio": 2.1052631578947367,
   "title": [
    "Two-Speaker Dialogue from Portraits",
    "双人像引导对话生成"
   ],
   "desc": [
    "The driver asks if the car will start. The engine catches, and the passenger breaks into a grin and answers.",
    "司机问老车还能不能发动。发动机一响，副驾就笑着接了话。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/C11b.jpg",
   "file": "media/C11b.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/C11b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/C11b-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man with brushed-back white hair in a pale checked jacket over a pink shirt in <Picture 1>.\n<Subject 2> is the young man with short curls in a navy jacket over a gray T-shirt in <Picture 2>.\n\nsummary:\n[reference generation] <Subject 1> and <Subject 2> listen for an old car to start in a workshop. Their faces and clothing follow <Picture 1> and <Picture 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His face, white hair, plaid jacket and pink shirt follow <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - His facial features, short curls, navy jacket and gray T-shirt follow <Picture 2> throughout the shot.\n\ndetailed_description:\nThe live-action scene has muted workshop colors and bright, diffused daylight from a large garage door.\n[Shot 1] A steady two-shot looks forward from the dashboard of a parked vintage car. On the left <Subject 1> sits behind a thin steering wheel, white hair catching the light from the windshield. The pale checks of his jacket show over the rim. On the right <Subject 2> sits in the passenger seat, short curls silhouetted against the rear window and his navy jacket open over a gray shirt. The two faces are at the same depth and framed from the chest up. A red tool cabinet and a row of hanging work lights are softly visible through the rear glass. The dashboard occupies a slim strip below their chests.\n\nThe cabin is quiet. The white-haired driver glances at the passenger, then down toward the ignition beside the wheel. <Subject 1> (S1) asks in a gravelly, doubtful voice, <d>[English] Think it'll start?</d> He closes his mouth and turns his wrist just beneath the rim of the wheel. The passenger watches in silence. The starter motor turns over twice with a strained mechanical whir, catches, then drops into a smooth, lower idle. Both men lift their eyes at the change in sound. The passenger’s shoulders relax and a surprised smile appears. <Subject 2> (S2) answers in a bright, clear voice, <d>[English] Listen to that!</d> He opens his mouth broadly on the stressed words. The driver listens, his lips closed.\n\nThe passenger finishes speaking with more than a second left in the shot. The driver smiles back and lets his hand rest on the wheel. The idle continues at an even pitch. A slight vibration in the narrow strip of dashboard catches the light, while the camera stays steady on the two relieved faces.\n\noverall_soundscape:\nA close, enclosed car interior mutes the distant workshop ambience. Engine sound is heard through the dashboard.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Think it'll start?",
    "Listen to that!"
   ],
   "order": 52,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.6607
  },
  {
   "id": "V08b",
   "ratio": 2.125,
   "title": [
    "Voice Transfer for a Spoken Command",
    "指定音色生成命令式台词"
   ],
   "desc": [
    "An official calls for an attendant and orders the grain released. The voice sample supplies his timbre, and the prompt gives him new lines.",
    "老臣唤来侍从，下令立即开仓放粮。男声音色来自参考片段，两句台词均由提示词指定。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/V08b.jpg",
   "file": "media/V08b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/V08b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 3.16,
     "wave": [
      32,
      79,
      95,
      90,
      66,
      100,
      95,
      89,
      31,
      72,
      93,
      77,
      61,
      85,
      77,
      39,
      45,
      69,
      71,
      71,
      49,
      63,
      78,
      84,
      88,
      58,
      64,
      65,
      79,
      80,
      84,
      84,
      77,
      71,
      62,
      46,
      25,
      18,
      5,
      4,
      48,
      85,
      84,
      71,
      46,
      53,
      50,
      18,
      31,
      49,
      90,
      73,
      67,
      62,
      56,
      65,
      70,
      69,
      78,
      45,
      30,
      25,
      26,
      29,
      34,
      49,
      55,
      40,
      36,
      63,
      31,
      16
     ],
     "kind": "audio",
     "src": "inputs/V08b-a1.wav",
     "role": "voice",
     "gain": 1.3646
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly official with gray hair, a dark ceremonial crown and a richly patterned black robe. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] An elderly official orders the granaries opened. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nClear daylight strikes rows of golden grain sacks in the open doors of a timber granary.\n[Shot 1] An eye-level chest-up shot centers <Subject 1> from <Picture 1>. His hands are clasped inside the patterned sleeves at chest height. The sacks and a red timber doorway remain softly focused behind him. He lifts his head and fixes his eyes on an unseen attendant beside the camera. At about 0.6 seconds, <Subject 1> (S1) calls in the mature, resonant male voice timbre referenced from <Audio 1>, <d>[Chinese] 来人！</d> He presses his lips together as his hands lower slightly. From about 1.9 to 4.8 seconds, <Subject 1> (S1) delivers the order in the same strong voice, <d>[Chinese] 开仓放粮，今天就办！</d> His mouth opens widely on the command, then closes after the final syllable. The camera remains still as he holds a resolute expression. A faint breeze stirs the edges of his sleeves.\n\noverall_soundscape:\nA soft outdoor breeze and a faint rustle from the sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "来人！",
    "开仓放粮，今天就办！"
   ],
   "order": 54,
   "people": 1,
   "scene": "",
   "gain": 0.335
  },
  {
   "id": "V13b",
   "ratio": 2.0,
   "title": [
    "Portrait Animation with Recorded Speech",
    "人像与对白录音驱动生成"
   ],
   "desc": [
    "A martial arts instructor tells a student when he will mark the exam, following the supplied dialogue.",
    "教练抬眼报时，低头看卷，再交代批卷时间。对白来自输入的录音。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/V13b.jpg",
   "file": "media/V13b.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/V13b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 4.81,
     "wave": [
      46,
      63,
      79,
      65,
      80,
      77,
      56,
      57,
      67,
      60,
      59,
      53,
      49,
      35,
      26,
      22,
      15,
      28,
      52,
      67,
      62,
      45,
      64,
      100,
      62,
      29,
      17,
      15,
      13,
      14,
      13,
      14,
      14,
      14,
      15,
      15,
      14,
      65,
      79,
      72,
      55,
      77,
      70,
      74,
      68,
      48,
      53,
      59,
      39,
      42,
      25,
      13,
      14,
      14,
      13,
      32,
      66,
      68,
      58,
      66,
      47,
      68,
      46,
      26,
      27,
      77,
      54,
      44,
      36,
      24,
      14,
      12
     ],
     "kind": "audio",
     "src": "inputs/V13b-a1.wav",
     "role": "speech",
     "gain": 1.2735
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the short-haired man wearing a white martial arts jacket. Use <Picture 1> for the appearance of this person.\n<Audio 1> is the synchronized Mandarin dialogue track for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reuse] An instructor gives his student the schedule for a written exam. <Picture 1> supplies the appearance of <Subject 1>. The dialogue of <Subject 1> (S1) reuses <Audio 1> at its original timing.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: partially_copy - Reuse the complete speech stem at its original time as the dialogue layer for <Subject 1> (S1), preserving the pauses, articulation and delivery.\n\ndetailed_description:\nThe scene uses bright, soft daylight and the clean warm tones of natural wood.\n[Shot 1] A locked eye-level medium close-up shows <Subject 1> from <Picture 1> sitting at a low desk beside a training hall. Wooden wall bars and green practice mats blur behind his shoulders. A narrow stack of examination papers is visible at the bottom of the frame. His hands stay below his collar. <Subject 1> (S1) speaks with the recorded male voice copied from <Audio 1>, <d>[Chinese] 现在是四点半。六点四十的时候，我来批改你的试卷。</d> His mouth is already forming the first syllable as the shot opens. His gaze lifts toward the student while he gives the first time. Near 1.7 seconds his lips close and he glances at the papers. Around 2.5 seconds he resumes, lifting his chin slightly. His lips part again at about 3.7 seconds for the last phrase. He closes his mouth by about 4.8 seconds and looks steadily at the student. The room remains hushed.\n\noverall_soundscape:\nFaint indoor ambience beneath the close, unhurried male voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "现在是四点半。六点四十的时候，我来批改你的试卷。"
   ],
   "order": 55,
   "people": 1,
   "scene": "",
   "gain": 0.9661
  },
  {
   "id": "X23",
   "ratio": 1.7916666666666667,
   "title": [
    "Portrait-Guided Facial Reaction",
    "人像引导表情反应"
   ],
   "desc": [
    "Steam rises from the pot. The woman draws back, closes her eyes and smiles.",
    "锅里冒起一股蒸汽，老人往后让了让，闭眼一笑。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/X23.jpg",
   "file": "media/X23.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X23-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older woman with short graying hair and an olive green cardigan over a floral blouse in <Picture 1>.\n\nsummary:\n[reference generation] An older woman looks up from a steaming pot. <Picture 1> defines the appearance of <Subject 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the older woman with short graying hair and an olive green cardigan over a floral blouse from <Picture 1> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.17 seconds. A locked portrait at kitchen counter height frames <Subject 1> from the chest up, with a bright rectangular window behind her and the edge of a deep iron pot visible at the bottom left. She leans toward the pot to check the water. A plume of white steam rises from the pot with a sudden hiss. She pulls back, closes her eyes for an instant and smiles. The steam drifts sideways toward the window, leaving her face clearly visible in warm morning light.\n\noverall_soundscape:\nThe close burble of water reaching a boil, a growing hiss and the quiet tick of a stove. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 56,
   "people": 1,
   "scene": "",
   "gain": 2.6002
  },
  {
   "id": "X15",
   "ratio": 2.6666666666666665,
   "title": [
    "Motion Ending at a Target Frame",
    "尾帧约束人物入场"
   ],
   "desc": [
    "The visitor crosses the courtyard and leans over the table, bringing both men into the positions shown in the final frame.",
    "来人从右侧快步走向树下，在桌边俯身，落到给定尾帧里两人相对的位置。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X15.jpg",
   "file": "media/X15.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X15-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 5.83-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a locked wide view of a courtyard under cool daylight. A man in a dark blue robe sits on the left at a low wooden table under a leafy tree. A man in pale blue robes enters from the right, moving quickly across the paving. His sash and hem swing in time with his steps. As he approaches the table the seated man turns his head. The visitor slows, plants his feet beside the table and leans over it. Their positions and the entryway, hanging sign, tree and lanterns converge on the exact final view in <Picture 1>.\n\noverall_soundscape:\nFast leather-soled steps on stone that stop at the table, rustling leaves and a quiet courtyard. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 57,
   "people": 2,
   "scene": "",
   "gain": 2.541
  },
  {
   "id": "B89",
   "ratio": 2.3333333333333335,
   "title": [
    "Hindi Speech and Hand Gestures",
    "印地语对白与手势生成"
   ],
   "desc": [
    "A wide-eyed student makes his case in Hindi, gesturing with both hands as he works his way from calculators to zippers.",
    "学生睁大双眼，用印地语举例。从计算器讲到拉链，他边说边用双手比画。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B89.jpg",
   "file": "media/B89.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B89-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man whose whole-person appearance is defined by <Picture 1>.\n\nsummary:\n[reference generation] The target video is a 7.33-second medium close-up of <Subject 1> in a classroom. <Subject 1> stands centered, looking directly ahead with a surprised expression and gesturing with his hands while speaking, with other people partially visible on either side.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the man's whole-person appearance is retained as defined by <Picture 1>.\n\ndetailed_description:\nThe target video uses a realistic, evenly lit classroom style with a steady medium close-up composition.\n[Shot 1] <Subject 1> stands in the center of the frame, facing directly toward the camera with a surprised expression, his eyes wide and focused and his mouth slightly open. He gestures with his hands as he speaks, his movements small and contained within the medium close-up. <Subject 1> (S1) says: <d>[Hindi] कैलकुलेटर मशीन है सर सर एक्चुअली हम मशीनों से घिरे हुए हैं सर पेन के निप से लेके पैंट की जिप तक सब मशीन है सर.</d> Behind him, a classroom environment is visible, with blue chairs and windows in the background, and several other people partially in view on either side of the frame. The lighting is even and bright, illuminating the scene consistently. The camera remains steady throughout the sequence, maintaining the medium close-up framing of <Subject 1>.\n\noverall_soundscape:\nQuiet classroom ambience with faint background room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "कैलकुलेटर मशीन है सर सर एक्चुअली हम मशीनों से घिरे हुए हैं सर पेन के निप से लेके पैंट की जिप तक सब मशीन है सर."
   ],
   "order": 58,
   "people": 1,
   "scene": "",
   "gain": 1.3646
  },
  {
   "id": "B98",
   "ratio": 2.4166666666666665,
   "title": [
    "Voice-Over with Silent Characters",
    "画外旁白与人物静默"
   ],
   "desc": [
    "The camera pans from a bearded man to the boy in the portrait. A Mandarin narrator speaks off screen while both figures stand quietly in the field.",
    "镜头从蓝帽男子移向参考图中的红衣男孩。普通话旁白响起，两人安静地站在草地上，望向前方。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B98.jpg",
   "file": "media/B98.mp4",
   "family": "R2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B98-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the bearded man in a blue cap and red bandana, defined by the task text and appearing in the foreground of the sunlit grassy field.\n<Subject 2> is the person whose appearance is defined by <Picture 1>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> and <Subject 2> standing still in a sunlit grassy field. <Picture 1> provides the whole-person appearance reference for <Subject 2>, while <Subject 1> is defined by the supplied text description. The camera slowly pans left to reveal both figures facing forward in a quiet outdoor setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the bearded man in a blue cap and red bandana is retained as the foreground figure facing the camera.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n\ndetailed_description:\nThe target video uses a naturalistic outdoor style with warm sunlight, shallow depth of field, and a quiet observational tone.\n[Shot 1] The scene opens in a sunlit grassy field with blurred figures visible in the distance. <Subject 1>, a bearded man wearing a blue cap and red bandana, stands in the foreground and looks directly toward the camera with a serious expression. The camera slowly pans to the left, revealing <Subject 2>, the young boy whose whole-person appearance is defined by <Picture 1>, standing beside <Subject 1>. <Subject 2> faces forward with a focused gaze, with appearance defined by <Picture 1>. Both figures remain still in the foreground while the warm natural light highlights their faces and clothing. The focus stays on the two individuals, preserving their stillness and the quiet atmosphere of the outdoor setting through the end of the shot.\n\nDuring this shot, the vocal timeline accompanies the visual actions as follows:\nAn off-screen narrator (S1) says in an off-screen voiceover: <d>[Chinese] 这样伪装起来不易被发现,在风和水流中漂流.</d> The visible subjects do not lip-sync the narration.\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这样伪装起来不易被发现,在风和水流中漂流."
   ],
   "order": 60,
   "people": 1,
   "scene": "",
   "narration": true,
   "gain": 12.5893
  },
  {
   "id": "B177",
   "ratio": 2.0,
   "title": [
    "Presenter Motion Transfer",
    "讲解动作迁移"
   ],
   "desc": [
    "A presenter in a sage green suit raises his clicker and turns to the audience to announce the opening of a flagship store.",
    "换上浅绿西装的讲解人拿起白色翻页器，转头向观众介绍旗舰店的开业进展。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/B177.jpg",
   "file": "media/B177.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B177-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/B177-v1.jpg",
     "kind": "video",
     "src": "inputs/B177-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 0> is the person whose appearance is defined by <Picture 1>. His performance follows the sole standing presenter in <Video 1>.\n<Subject 1> is the large flat-screen monitor and stand described in the text, retaining its black bezel, glossy display panel, lower stand, and screen-mounted placement.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video shows <Subject 0> standing to the viewer's right of <Subject 1> and presenting beside the screen. <Subject 0> keeps the whole-person appearance defined by <Picture 1> while following the sole presenter's actions and expressions in <Video 1>; <Subject 1> keeps the monitor and stand defined by the text description.\n\nretention_analysis:\n<Subject 0> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. Performance from the mapped source performer in <Video 1>: the sole presenter's gesturing, mouth movements, gaze changes, weight shifts, and presentation rhythm are transferred to <Subject 0>.\n<Subject 1> (appears in [Shot 1]): fully_preserved - the physical flat-screen monitor, black bezel, glossy display surface, lower stand, and screen-mounted placement are retained.\n<Video 1> (whole-video camera and temporal structure): fully_preserved - the camera framing, continuous shot structure, and temporal pacing specified in detailed_description are followed.\n\ndetailed_description:\nThe target video is a realistic corporate presentation, captured as a static waist-up medium shot in a bright modern office.\n[Shot 1] <Subject 0> stands upright on the viewer's right side of <Subject 1>, the large flat-screen monitor and stand. <Subject 1> retains its black bezel, glossy display panel, lower stand, and screen-mounted placement. The monitor displays the presentation slide: on the left, a circular logo area reads \"Meton food\" and \"美糖爆米花\"; to the right, large white Chinese text reads \"美糖爆米花 销售新模\". A faint reflected outline of the room appears on the screen. Behind the man and screen, tall windows provide a hazy bright exterior, possibly a cityscape, while vertical wooden or metallic slats appear on the far left. Soft even indoor light, supplemented by natural light from the windows, gives a professional corporate atmosphere.\nThe camera remains static in the waist-up composition. In his right hand, <Subject 0> holds a small white remote or clicker. He gestures slightly with that hand, occasionally shifts his weight, and keeps his gaze slightly off-camera to his left as if addressing an unseen audience. His expression remains serious and focused, with small changes in gaze, head angle, hand motion, and posture matching the presenter's presentation rhythm in <Video 1>. His mouth moves in sync with the audio as he speaks continuously in a clear, steady, professional tone. <Subject 0> (S1) says: <d>[Chinese] 我们美腾爆米花的线下旗舰体验店即将开业,目前正在顺利的推进当中.</d>\nWhen the line finishes, his lips close, and he maintains a composed posture and a slight remaining motion of the clicker hand.\n\noverall_soundscape:\nQuiet indoor room ambience with subtle room tone continues throughout.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我们美腾爆米花的线下旗舰体验店即将开业,目前正在顺利的推进当中."
   ],
   "order": 61,
   "people": 1,
   "scene": "",
   "gain": 0.2317
  },
  {
   "id": "Y06",
   "ratio": 1.826086956521739,
   "title": [
    "Recasting and Scene Replacement",
    "人物与场景联合替换"
   ],
   "desc": [
    "Two new characters examine a plan at a boatyard. The timing of the paper turn and the woman’s folded arms follows the original performance.",
    "场景从厅堂换到船厂。年轻人把图纸转给同事看，她抬起双臂，复现原片里两人的动作。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y06.jpg",
   "file": "media/Y06.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y06-v1.jpg",
     "kind": "video",
     "src": "inputs/Y06-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat. Transfer the movement, gaze and expression of the performer on the left in <Video 1> to this person.\n<Subject 2> is a young man with tawny hair, rolled white sleeves and a rust-colored apron. Transfer the movement, gaze and expression of the performer on the right in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A boatbuilder shows his colleague a large paper plan. Text specifies the new cast. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the left in <Video 1>. Give the new character the appearance described in the prompt.\n<Subject 2> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the right in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nA fixed waist-up two-shot in a boatbuilding shed. Overcast daylight enters through a long window above wooden ribs and coils of rope.\n[Shot 1] <Subject 1>, a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat, is on the left. <Subject 2>, a young man with tawny hair, rolled white sleeves and a rust-colored apron, is on the right. Both are seated with their eyes lowered. The man reaches to his right, lifting a broad sheet of cream drawing paper into view around 00:01.100. He turns the curved sheet toward his colleague. She looks down, bringing both forearms together in front of her chest while he lowers the sheet below the frame. The paper crackles as it bends. Both hold their attention on the plan in silence. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA gull calls far outside. The foreground sound is stiff paper unfolding, followed by a soft brush of sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 62,
   "people": 2,
   "scene": "new",
   "gain": 3.9811
  },
  {
   "id": "W08",
   "ratio": 1.826086956521739,
   "title": [
    "Korean Speech from Text",
    "文本生成韩语对白"
   ],
   "desc": [
    "Under the red darkroom light, a photographer turns to her colleague and exclaims in Korean that the picture has appeared.",
    "红灯下，戴圆眼镜的女子转向身边的同事，用韩语说相片显影了，又低头一笑。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W08.jpg",
   "file": "media/W08.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A quiet, close live-action shot in a red photographic darkroom frames a Korean woman (S1) with round glasses, a short black fringe and a dark denim apron. A row of freshly developed black-and-white photographs hangs in soft focus behind her. The red light is bright enough to show her lips clearly.\n\nShe studies a developing tray below the camera. Her eyes widen. She looks up at a colleague just to the right of the lens and says with a clear, excited female Korean voice, <d>[Korean] 와, 사진이 나왔어요!</d> Her mouth opens wide on the exclamation, then forms the rest of the phrase. She closes her lips and looks down again with a pleased smile.\n\noverall_soundscape:\nThe gentle trickle of a tap and one clear, excited voice in a small enclosed room.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "와, 사진이 나왔어요!"
   ],
   "order": 63,
   "people": 1,
   "scene": "",
   "gain": 0.26
  },
  {
   "id": "B222",
   "ratio": 2.125,
   "title": [
    "Voice Control Across Speaker Turns",
    "双人轮流发言与音色控制"
   ],
   "desc": [
    "She insists on taking revenge first. After a pause, he relays the chancellor’s request for more time.",
    "女子坚持先报仇。两人沉默片刻，男子转达丞相的话，请她再等一等。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/B222.jpg",
   "file": "media/B222.mp4",
   "family": "RA2VA",
   "seconds": 14.375,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B222-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/B222-i2.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 1.42,
     "wave": [
      4,
      4,
      23,
      31,
      31,
      59,
      94,
      100,
      93,
      58,
      49,
      83,
      96,
      95,
      94,
      51,
      39,
      48,
      46,
      58,
      87,
      82,
      55,
      50,
      41,
      61,
      73,
      62,
      62,
      60,
      39,
      27,
      43,
      47,
      42,
      72,
      62,
      25,
      31,
      45,
      62,
      62,
      64,
      74,
      73,
      44,
      22,
      46,
      63,
      44,
      43,
      47,
      49,
      59,
      62,
      41,
      46,
      55,
      43,
      21,
      5,
      6,
      22,
      27,
      27,
      25,
      21,
      14,
      8,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/B222-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 1.0471
    },
    {
     "num": 2,
     "seconds": 0.66,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      7,
      11,
      20,
      27,
      31,
      85,
      96,
      92,
      89,
      89,
      74,
      72,
      72,
      61,
      63,
      76,
      88,
      95,
      92,
      84,
      67,
      55,
      38,
      45,
      53,
      52,
      46,
      49,
      39,
      85,
      100,
      95,
      83,
      73,
      64,
      46,
      36,
      33,
      22,
      62,
      51,
      38,
      33,
      35,
      33,
      31,
      22,
      29,
      49,
      52,
      52,
      48,
      48,
      54,
      77,
      91,
      96,
      92,
      87,
      55,
      26,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/B222-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 0.7586
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n<Subject 3> is the traditional courtyard environment, with dark wooden columns, cream curtains, lattice windows, hanging lanterns, and potted flowering shrubs.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S2); the reference recording’s words are not copied.\n\nsummary:\n[reference generation + audio reference] The target video shows <Subject 1> and <Subject 2> standing facing each other in a static medium two-shot inside <Subject 3>, exchanging a tense conversation about revenge and a decision to be considered. <Audio 1> and <Audio 2> provide the voice-timbre references for the two speakers.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained.\n<Subject 3> (appears in [Shot 1]): fully_preserved - the courtyard's dark wooden columns, cream curtains, lattice windows, hanging lanterns, and potted flowering shrubs remain stable.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video uses a live-action cinematic style with warm daylight and soft natural tones.\n[Shot 1] A static medium two-shot frames <Subject 1> on the left and <Subject 2> on the right, both standing in <Subject 3>. Behind them, the courtyard's dark wooden columns, cream curtains, lattice windows, hanging lanterns, and potted flowering shrubs remain visible. <Subject 1> speaks with a serious expression, her gaze fixed on <Subject 2>, using the voice timbre referenced from <Audio 1>: <Subject 1> (S1), using the voice timbre of <Audio 1>: <d>[Chinese] 我一定要先报仇.</d> She pauses, then adds, <Subject 1> (S1), using the voice timbre of <Audio 1>: <d>[Chinese] 然后.</d> and continues, <Subject 1> (S1), using the voice timbre of <Audio 1>: <d>[Chinese] 才会去想其他的事情.</d> <Subject 2> listens with a stern look, then responds while maintaining eye contact, using the voice timbre referenced from <Audio 2>: <Subject 2> (S2), using the voice timbre of <Audio 2>: <d>[Chinese] 丞相说了.</d> He continues, <Subject 2> (S2), using the voice timbre of <Audio 2>: <d>[Chinese] 这件事情.</d> and concludes, <Subject 2> (S2), using the voice timbre of <Audio 2>: <d>[Chinese] 让他先考虑.</d> The two remain in their positions throughout the exchange.\n\noverall_soundscape:\nQuiet outdoor courtyard ambience with faint natural background noise and subtle rustling of fabric as the two figures stand in place.\n\nnon_diegetic_music:\nA gentle, melancholic orchestral underscore featuring soft strings and a delicate piano melody, building slightly in intensity before settling into a sustained, reflective tone.",
   "lines": [
    "我一定要先报仇.",
    "然后.",
    "才会去想其他的事情.",
    "丞相说了.",
    "这件事情.",
    "让他先考虑."
   ],
   "order": 68,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.6237
  },
  {
   "id": "X16",
   "ratio": 2.0,
   "title": [
    "Character Entry Between Keyframes",
    "首尾帧控制人物入场"
   ],
   "desc": [
    "A man in a gray apron opens the door. His visitor steps inside, and the two exchange a smile.",
    "灰围裙男子应声开门。穿格纹西装的来客迈进玄关，两人相视一笑。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X16.jpg",
   "file": "media/X16.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X16-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X16-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 5.42-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a static wide shot begins on the empty apartment entrance in <Picture 1>. A gray door stands closed beside oak cabinetry. A quick knock comes from outside. A man in a white shirt and gray apron steps in from the left, crosses the space and opens the door inward. The moving door reveals a second man in a dark blue checked suit and white shirt. The visitor takes one stride inside. The two men see each other and smile. Hold the door angle and the two men’s relative positions exactly as seen in <Picture 2>, with the cabinet light unchanged.\n\noverall_soundscape:\nKnocking on the door, quick indoor footsteps and the quiet click of a latch as the door swings open. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 71,
   "people": 2,
   "scene": "",
   "gain": 1.2589
  },
  {
   "id": "Y23",
   "ratio": 2.736842105263158,
   "title": [
    "Head Turn Transfer to a New Scene",
    "跨场景转头动作迁移"
   ],
   "desc": [
    "On the bridge at night, a gray-bearded crewman turns to look past the camera and reports a signal. His colleague watches in silence as the camera moves closer.",
    "夜色中的驾驶室里，灰胡子船员转头望向镜头左侧，报告看到了信号。镜头逐渐推近，身后的同事安静地望着前方。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Y23.jpg",
   "file": "media/Y23.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Y23-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/Y23-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/Y23-v1.jpg",
     "kind": "video",
     "src": "inputs/Y23-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an older man with wavy blond-gray hair, a graying beard and a brown jacket from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a woman with dark hair tied back, dark-rimmed glasses and a gray jacket from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A watch officer turns and reports a sighting. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nA night watch on the bridge of a rescue vessel. Blue light reflects off the windows, with distant harbor lights beyond. The man in the foreground fills most of the frame. His colleague stays behind him at far right, slightly out of focus.\n[Shot 1] <Subject 1>, an older man with wavy blond-gray hair, a graying beard and a brown jacket, is on the left. <Subject 2>, a woman with dark hair tied back, dark-rimmed glasses and a gray jacket, is on the right. He turns from screen right to look past the left side of the camera in the first second. As the camera pushes in, his eyes narrow and his brow tightens. The woman looks on silently. At 00:03.700 <Subject 1> (S1) reports in a firm low male voice, <d>[Chinese] 我看见信号了。</d> His mouth opens clearly on the words and closes around 00:05.500 as he holds his gaze. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA low steady vibration of a boat engine beneath the single close male line. A faint wash of water outside.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我看见信号了。"
   ],
   "order": 72,
   "people": 2,
   "scene": "new",
   "gain": 0.3589
  },
  {
   "id": "W17",
   "ratio": 2.4,
   "title": [
    "Walking and Wind Sounds from Text",
    "文本生成行走与风声"
   ],
   "desc": [
    "A hiker in blue slows to a stop on the ridge. Wind sweeps sand past a line of footprints in the evening light.",
    "蓝衣徒步者在沙脊上放慢脚步，停了下来。晚风卷过一串脚印，细沙在夕阳下泛着金光。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W17.jpg",
   "file": "media/W17.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A still panoramic live-action shot at sunset silhouettes a lone hiker in a cobalt jacket and dark hiking trousers against a golden sand ridge. The entire body is visible. Side lighting draws fine ripples across the face of the dune, with long shadows to the right.\n\nThe hiker walks along the crest from left to right, feet sinking into the soft sand. A gust lifts a fine stream of sand off the ridge and sends it horizontally across the slope. The walker turns a shoulder into the wind, pauses and watches the amber grains drift away. Tracks behind the boots remain visible as the air clears.\n\noverall_soundscape:\nMuted crunches in soft sand give way to a dry wind gust and the hiss of airborne grains. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 75,
   "people": 1,
   "scene": "",
   "gain": 2.884
  },
  {
   "id": "Z12",
   "ratio": 2.142857142857143,
   "title": [
    "Speech and Music from a Mixed Track",
    "混合音轨驱动举杯对白"
   ],
   "desc": [
    "A young man holds out a porcelain cup and thanks his brother. The reference recording sets the timing of his words, the clink and the piano accompaniment.",
    "年轻人举着瓷杯，向哥哥说出心里话。对白、碰杯声和钢琴伴奏都来自同一段混音参考。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z12.jpg",
   "file": "media/Z12.mp4",
   "family": "TA2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "seconds": 7.221,
     "wave": [
      35,
      72,
      59,
      45,
      40,
      42,
      46,
      44,
      40,
      40,
      42,
      37,
      36,
      37,
      43,
      40,
      39,
      40,
      86,
      40,
      38,
      40,
      46,
      42,
      40,
      39,
      40,
      38,
      38,
      56,
      71,
      76,
      72,
      55,
      42,
      40,
      37,
      40,
      44,
      38,
      53,
      83,
      88,
      64,
      58,
      62,
      40,
      34,
      33,
      32,
      35,
      30,
      33,
      41,
      44,
      41,
      36,
      35,
      33,
      31,
      29,
      92,
      100,
      62,
      69,
      51,
      39,
      37,
      65,
      37,
      26,
      26
     ],
     "kind": "audio",
     "src": "inputs/Z12-a1.wav",
     "role": "full",
     "gain": 1.0233
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the full recording of the man (S1), porcelain and quiet accompaniment.\n\nsummary:\n[audio reuse] A young Chinese man (S1) offers his brother a toast at a wooden restaurant table. The timing of the recorded performance comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A young Chinese man (S1) offers his brother a toast at a wooden restaurant table. A fixed waist-up shot shows his open white collar and wet eyes. He speaks down to his cup, <d>[Chinese] 哥。</d> He taps the edge of his small porcelain cup against another cup near the bottom of frame on the sharp clink in <Audio 1>. He faces his brother just off camera and speaks the rest of the recording with a catch in his voice, <d>[Chinese] 我，敬你一杯。</d> He pauses before adding <d>[Chinese] 你为我受委屈了。</d> His lips close, the cup still below his face.\n\noverall_soundscape:\nUse the complete synchronized mix of <Audio 1> with the porcelain strike in place.\n\nnon_diegetic_music:\nKeep the original background score embedded in <Audio 1> exactly as recorded.",
   "lines": [
    "哥。",
    "我，敬你一杯。",
    "你为我受委屈了。"
   ],
   "order": 77,
   "people": 1,
   "scene": "",
   "gain": 0.955
  },
  {
   "id": "APP-07-2",
   "ratio": 2.0,
   "title": [
    "Ask a Question Instead",
    "改为拿笔提问"
   ],
   "desc": [
    "Pen in hand, the woman sighs and asks how he managed to grab the phone. The camera drifts to the right.",
    "女子拿着笔轻叹了一声，追问他怎么把电话夺过来的。镜头缓缓右移。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/APP-07-2.jpg",
   "file": "media/APP-07-2.mp4",
   "family": "R2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/APP-07-2-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the first frame of [Shot 1], showing a young woman with medium-brown hair in a low ponytail and wispy bangs, wearing a white collared shirt and red necktie, seated in a softly blurred office while looking slightly to the left of the frame and holding a black-and-white pen in her raised right hand.\n\nsummary:\n[keyframe completion] <Picture 1> is used as the actual opening frame of an 8.32-second office scene in which a young woman holding a pen shifts her gaze and hand position, speaks a sequence of Mandarin questions while the camera slowly tracks right, and remains backed by continuous acoustic-guitar and string background music.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - the opening image's subject, framing, posture, expression, pen position, clothing, and blurred office background are retained as the first frame before the described gaze, hand, speech, and camera movements continue the action.\n\ndetailed_description:\nThe scene is a medium close-up with a shallow depth of field. It is brightly lit with warm highlights on the woman's hair and cool ambient daylight, creating a cinematic, contemplative atmosphere.\n\n[Shot 1] From <Picture 1>, the young woman with medium-brown hair in a low ponytail and wispy bangs sits in an office. She wears a crisp white collared shirt with a red necktie. The softly blurred background contains a blue wall, a framed picture, white Venetian blinds on the left and right, a black desk lamp, and a green leafy plant. In the opening composition, she looks slightly to the left of the frame with a furrowed brow and parted lips. Her right hand is raised, gripping a black-and-white pen near her chest, while her left fingers are near the pen. Her left hand briefly touches the pen before dropping out of frame. A brief, soft sigh is audible from S1, the young woman, as she shifts her gaze forward, lowers her right hand slightly while still gripping the pen, and tilts her head subtly to her right. S1 then begins speaking in Mandarin in a clear, moderately paced, and inquisitive female voice: <d>[Mandarin Chinese] 可是我有个问题啊！</d> As she speaks, the camera slowly tracks to the right, gradually shifting her toward the left of the frame. She pauses briefly, raises the pen slightly toward her chest, and tilts her head to the left while maintaining an earnest, questioning expression with slightly raised eyebrows. She continues speaking, <d>[Mandarin Chinese] 你们说，就在这一瞬间，</d> while gesturing subtly with the pen and shifting her gaze slightly toward the right side of the frame. After a brief pause, she brings her left hand back up to touch the pen, then asks with rising emphasis and a more animated, puzzled tone, <d>[Mandarin Chinese] 他是怎么把电话夺过来的？</d> As she delivers this final incomplete phrase, she turns her head further to her left, looks downward toward the bottom right of the frame, and lowers her hands out of view just before the clip cuts off.\n\noverall_soundscape:\nThe only explicitly described non-verbal human sound is a brief, soft sigh from the young woman near the beginning of the scene; physical ambience and other sound events are otherwise unspecified.\n\nnon_diegetic_music:\nSoft, melodic background music featuring acoustic guitar and warm strings plays continuously underneath the dialogue.",
   "lines": [
    "可是我有个问题啊！",
    "你们说，就在这一瞬间，",
    "他是怎么把电话夺过来的？"
   ],
   "order": 78,
   "people": 1,
   "variation": {
    "base": "X01",
    "dimension": "story",
    "changedRefs": [],
    "cn": "两段视频使用同一首帧。A 追看纸飞机，B 拿笔追问，镜头和声音也随剧情变化。",
    "en": "Both clips start from the same frame. A follows a paper plane. B asks a question, with a different camera move and soundtrack."
   },
   "scene": "",
   "gain": 0.2541
  },
  {
   "id": "W04",
   "ratio": 2.4,
   "title": [
    "Two-Speaker Exchange from Text",
    "纯文本生成双人问答"
   ],
   "desc": [
    "A woman turns to her companion and asks if a puzzle piece is missing. He looks down and tells her where to look. She grins at the table.",
    "女子转头问身旁的年轻人，拼图是不是少了一块。他低头说了句“在你胳膊肘下面”，她望向桌面，笑了起来。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W04.jpg",
   "file": "media/W04.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady eye-level two-shot frames a middle-aged woman (S1) with silver-streaked hair and a blue sweater on the left and a young adult man (S2) with dark curls and a maroon shirt on the right. They lean over a nearly finished landscape puzzle visible at the bottom of the frame. A brass reading lamp gives the room a warm glow.\n\nThe woman turns slightly toward him and asks in an amused British English voice, <d>[English] Missing a piece?</d> She closes her lips and raises an eyebrow. After a clear pause, he glances down to his right and replies in a softer male British English voice, <d>[English] Under your elbow.</d> He closes his mouth. She looks down, lifts her elbow and grins. Both faces stay visible and only the current speaker moves their lips.\n\noverall_soundscape:\nQuiet living-room ambience, clear alternating voices and a soft fabric brush when the elbow lifts.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Missing a piece?",
    "Under your elbow."
   ],
   "order": 79,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 1.5311
  },
  {
   "id": "W11",
   "ratio": 2.4,
   "title": [
    "A Shouted Warning from Text",
    "文本生成高声提醒"
   ],
   "desc": [
    "A man calls out over the wind as a red kite pulls at its line on a grassy slope.",
    "山坡上，一只红色风筝迎风扬起。男子提高声音，叮嘱对方慢一点，别松手。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W11.jpg",
   "file": "media/W11.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A bright eye-level live-action portrait shows a middle-aged Chinese man (S1) with a salt-and-pepper crew cut and a rust-colored overshirt on an open grassy hill. A red diamond-shaped kite and its long white ribbon tail drift across a pale blue sky behind him. The waist-up framing keeps his face and the kite visible.\n\nHe follows the kite with his eyes, tips his head forward and calls to someone beyond the lens in a warm, strong Mandarin voice, <d>[Chinese] 慢一点，别松手！</d> His lips come together before the second phrase and his jaw drops on the call. He closes his mouth, glances back up and smiles as the red kite climbs.\n\noverall_soundscape:\nWind brushes the grass and flutters the kite tail beneath a single clear male voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "慢一点，别松手！"
   ],
   "order": 80,
   "people": 1,
   "scene": "",
   "gain": 0.2851
  },
  {
   "id": "X10",
   "ratio": 2.1904761904761907,
   "title": [
    "First-Frame Reaction to Thunder",
    "首帧引导双人闻雷反应"
   ],
   "desc": [
    "Thunder interrupts a quiet moment on the sofa. Both turn toward the window, and the man rises while the woman stays seated.",
    "雷声响起，两人同时望向窗边。男子从沙发上起身，女子仍坐在原处。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X10.jpg",
   "file": "media/X10.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X10-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a steady wide living-room shot begins exactly on <Picture 1>. On the left a woman with wavy blonde hair in a pale green dress sits beside a red handbag. A man in a burgundy shirt sits opposite on a black sofa. The tall window behind her looks onto bright foliage. At the low roll of thunder they both turn toward the glass. A gust sends a broad ripple through the leaves outside and lifts the sheer curtain at the edge of the window. The man rises from the sofa in one motion and looks out. The woman stays seated and watches him. The white lamp, table and red bag stay in their original positions.\n\noverall_soundscape:\nA distant, low peal of thunder, a soft rush of wind and a brief leather creak as the man stands. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 82,
   "people": 2,
   "scene": "",
   "gain": 0.3199
  },
  {
   "id": "Z15",
   "ratio": 2.1904761904761907,
   "title": [
    "Keyframe Control with Recorded Speech",
    "首尾帧与单轨对白控制"
   ],
   "desc": [
    "A woman rests her fingers under her chin and teases her companion. He narrows his eyes and says nothing.",
    "卷发女子用手托着下巴，笑着打趣身旁的男子。他眯起眼睛，没有接话。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/Z15.jpg",
   "file": "media/Z15.mp4",
   "family": "RA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Z15-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/Z15-i2.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 5.808,
     "wave": [
      53,
      58,
      72,
      67,
      67,
      74,
      67,
      39,
      52,
      63,
      70,
      59,
      70,
      82,
      69,
      53,
      23,
      8,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      15,
      24,
      67,
      59,
      61,
      70,
      80,
      56,
      49,
      57,
      70,
      40,
      49,
      75,
      77,
      74,
      46,
      76,
      83,
      76,
      77,
      88,
      100,
      91,
      52,
      68,
      72,
      47,
      71,
      48,
      35,
      76,
      71,
      65,
      63,
      77,
      67,
      51,
      62,
      59,
      51,
      41,
      32
     ],
     "kind": "audio",
     "src": "inputs/Z15-a1.wav",
     "role": "speech",
     "gain": 0.861
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the first frame of [Shot 1].\n<Picture 2> is the last frame of [Shot 1].\n<Audio 1> is the recorded Mandarin dialogue of the curly-haired woman on the right (S1).\n\nsummary:\n[first-and-last frame completion + audio reuse] The woman teases a puzzled listener in a garden, moving from <Picture 1> to <Picture 2> with her words from <Audio 1>.\n\nretention_analysis:\n<Picture 1> (opening): fully_preserved - reproduce both faces and the foliage.\n<Picture 2> (closing): fully_preserved - end with her fingers under her own chin and the man squinting.\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] In a locked garden close-up, begin with the exact view in <Picture 1>. The woman (S1) at the right speaks from the first frame in sync with <Audio 1>, <d>[Chinese] 原来是演戏的。</d> The dark-haired man on the left angles his head toward her, puzzled, lips resting. The woman lifts her own hand to her own chin. At about 2.3 seconds she continues in profile, <d>[Chinese] 哎呀，是像泰国的呀，还是像韩国的呀？</d> Her pink fingernails rest below her own chin while the man narrows his eyes, his mouth still. Hold this composition to match <Picture 2>.\n\noverall_soundscape:\nUse the speech and pause from <Audio 1> with soft outdoor room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "原来是演戏的。",
    "哎呀，是像泰国的呀，还是像韩国的呀？"
   ],
   "order": 83,
   "people": 2,
   "scene": "",
   "gain": 0.5689
  },
  {
   "id": "W09",
   "ratio": 2.4,
   "title": [
    "Cockpit Dialogue and Engine Noise",
    "驾驶舱对白与引擎声生成"
   ],
   "desc": [
    "In the airship cockpit, the pilot asks, “Ready to fly?” Her companion answers, “Born ready.” The propeller grows louder.",
    "飞艇驾驶舱里，女机长问“准备好起飞了吗？”身旁的男子答“早就准备好了。”螺旋桨声随之变响。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W09.jpg",
   "file": "media/W09.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A locked, wide-format medium close-up frames two adult airship pilots facing forward in a timber cabin. On the left a Black woman (S1) wears a navy uniform with gold shoulder stripes. On the right a man (S2) with a sandy beard wears a tan flight jacket. Their faces are lit by the broad windows, with a pale cloud bank and brass gauges behind them.\n\nHe glances toward her without speaking. She asks in a steady American English voice, <d>[English] Ready to fly?</d> She closes her mouth and waits. He turns slightly toward her and replies in an eager, lower male voice, <d>[English] Born ready.</d> His lips press together on the first syllable and close after the answer. Both face forward as the clouds outside begin sliding down past the windows.\n\noverall_soundscape:\nAn even engine hum, two cleanly separated voices, and a gentle increase in propeller noise after the reply.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Ready to fly?",
    "Born ready."
   ],
   "order": 84,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 2.1627
  },
  {
   "id": "Y28",
   "ratio": 0.5476190476190477,
   "title": [
    "Silent Gesture Transfer",
    "保留无声手势的换角"
   ],
   "desc": [
    "A bearded man in a navy shirt follows the original performer’s sway, tilts his head and turns his palms up with a smile.",
    "卷起袖子的胡须男子随原表演左右轻晃，笑着歪头，再摊开双手。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y28.jpg",
   "file": "media/Y28.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y28-v1.jpg",
     "kind": "video",
     "src": "inputs/Y28-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a middle-aged man with a neat dark beard, a navy linen shirt with rolled sleeves and sand-colored trousers. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A man smiles, rocks gently and turns both palms upward. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nWarm light filters through the bedroom curtains. The bed stays on the left and a dresser with a round mirror on the right. A steady vertical camera frames him from the thighs up.\n[Shot 1] <Subject 1>, a middle-aged man with a neat dark beard, a navy linen shirt with rolled sleeves and sand-colored trousers, is in the center. He slides one open hand across the front of his shirt as the other rests near his thigh. He rocks to the opposite side and inclines his head with a smile. Around 00:02.800 both hands drop. He brings them forward with open palms, alternating small upward turns of his wrists. His eyebrows lift in a silent shrug as he looks into the lens. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nCloth brushing under his palm and muted room tone with a trace of air at the window. He makes no spoken sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 85,
   "people": 1,
   "scene": "original",
   "gain": 12.5893
  },
  {
   "id": "X05",
   "ratio": 2.1904761904761907,
   "title": [
    "Doorbell Reaction Between Keyframes",
    "首尾帧引导门铃反应"
   ],
   "desc": [
    "A chime sounds. The woman leans forward on the leather sofa to listen, then settles back with a faint smile.",
    "门铃响了一声。女子从皮沙发上探身细听，随后缓缓靠回去，露出浅笑。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X05.jpg",
   "file": "media/X05.mp4",
   "family": "R2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X05-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X05-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 6.71-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a steady medium close-up begins in <Picture 1>. A woman with short, carefully curled dark hair and a patterned scarf sits on a dark leather sofa in a cool blue sitting room. Her expression is solemn, her eyes lifted to the right. A single chime rings offscreen. She straightens, turns a little further toward the right, and leans forward to listen. After a short pause her shoulders drop and she sinks back into the leather. Her eyes soften and a small closed smile appears. The shot arrives at <Picture 2>, matching the angle of her face, folds of the scarf and position against the sofa. The lamp beside the window stays fixed.\n\noverall_soundscape:\nOne clear door chime with a short room echo, a soft creak of leather as she settles, and quiet indoor ambience. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 86,
   "people": 1,
   "scene": "",
   "gain": 2.3442
  },
  {
   "id": "W01",
   "ratio": 2.4,
   "title": [
    "Mandarin Dialogue from Text",
    "文本生成普通话双人对白"
   ],
   "desc": [
    "The older tailor turns to his colleague to ask which color to use. Still looking down at the workbench, she picks red.",
    "老师傅看向身边的年轻裁缝，问该配什么颜色。她盯着手里的活儿，答得干脆，“红的，漂亮！”"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W01.jpg",
   "file": "media/W01.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady cinematic medium close-up frames two adult Chinese tailors side by side in a sunlit sewing room. The older man (S1) on the left wears a dark cotton vest and oval glasses. The young woman (S2) on the right has cropped hair and a red measuring tape around her neck. Tall shelves of colorful thread spools are softly blurred behind them. Their hands stay below the frame.\n\nThey look down at the workbench. The man raises his eyes and asks in a mellow, measured Mandarin voice, <d>[Chinese] 配什么颜色？</d> He closes his lips and waits. After a quiet beat she meets his eyes and answers in a bright, decisive female voice, <d>[Chinese] 红的，漂亮！</d> She opens her mouth clearly on the last word, then closes her lips. He nods in agreement. Each listener keeps a relaxed, closed mouth while the other speaks.\n\noverall_soundscape:\nA sewing machine slows to a stop at the beginning. The two voices are close and distinct in the quiet shop.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "配什么颜色？",
    "红的，漂亮！"
   ],
   "order": 87,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.3548
  },
  {
   "id": "X06",
   "ratio": 2.0454545454545454,
   "title": [
    "Hand Motion Between Keyframes",
    "首尾帧约束手部动作"
   ],
   "desc": [
    "A young man leans closer as an elder holds a small golden cup. Footsteps sound outside, and the young man’s fingers stop just short of the rim.",
    "长者稳稳端着一只金杯，门外传来脚步声。白衣青年俯身靠近，指尖停在杯沿前。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X06.jpg",
   "file": "media/X06.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X06-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X06-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 5.62-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a dim, warm profile two-shot opens on <Picture 1>. A young man in an ivory robe leans in from the left toward a gray-bearded elder holding a small golden cup at the right. Both fall still when slow footsteps approach off camera. The young man looks sideways toward the doorway, then lowers his gaze and bends closer to examine the cup. The elder watches him and lets his wrist sink slightly, maintaining a firm grip. The younger man’s fingers rise at the bottom of the frame and stop just short of the cup. Hold the intimate gap between their faces and the exact cup position shown in <Picture 2>.\n\noverall_soundscape:\nHollow footsteps outside the room, a pause, then soft fabric sliding against a sleeve. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 88,
   "people": 2,
   "scene": "",
   "gain": 7.4131
  },
  {
   "id": "W07",
   "ratio": 2.4,
   "title": [
    "Text-Generated Q&A",
    "文本生成双人轮流问答"
   ],
   "desc": [
    "A surveyor looks up from the map and asks if they can cross the river. Her colleague tells her there’s a bridge to the north.",
    "帐篷里，女测绘员从地图上抬起头，问能不能过河。搭档答道，“北边有座桥。”"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W07.jpg",
   "file": "media/W07.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A still, warmly lit live-action two-shot shows two adult surveyors inside a field tent. A woman (S1) with a short black bob and a khaki jacket stands on the left. A man (S2) with a gray mustache and a faded blue shirt stands on the right. A large contour map lies low across the foreground, beneath their faces. Canvas seams and a hanging lamp frame the background.\n\nThe woman lifts her chin from the map and asks in a clear, concerned Mandarin voice, <d>[Chinese] 过得了河吗？</d> Her mouth closes. She watches the man silently. After a short pause he looks up and answers in a calm, gravelly Mandarin voice, <d>[Chinese] 北边有座桥。</d> He closes his lips and shifts his gaze toward the left edge of the map. She follows his gaze.\n\noverall_soundscape:\nThe canvas roof rustles softly in a breeze. Quiet paper movement under two clear, separate voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "过得了河吗？",
    "北边有座桥。"
   ],
   "order": 89,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.3508
  },
  {
   "id": "Z04",
   "ratio": 2.4,
   "title": [
    "Action Timing from Sound Effects",
    "音效驱动脚步与放置动作"
   ],
   "desc": [
    "A courier approaches a wooden desk. The footsteps, rustling paper and heavy thump of the folder follow the supplied sound effects.",
    "送件人走近木桌。脚步、纸张摩擦和厚卷宗拍到桌面的声音沿用输入音轨。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z04.jpg",
   "file": "media/Z04.mp4",
   "family": "TA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "seconds": 6.002,
     "wave": [
      31,
      35,
      37,
      36,
      29,
      29,
      32,
      40,
      34,
      30,
      30,
      33,
      34,
      27,
      34,
      38,
      36,
      35,
      31,
      36,
      32,
      32,
      34,
      31,
      33,
      45,
      34,
      49,
      31,
      32,
      27,
      31,
      27,
      28,
      31,
      31,
      23,
      25,
      24,
      27,
      28,
      26,
      27,
      23,
      29,
      26,
      28,
      32,
      55,
      54,
      44,
      41,
      54,
      100,
      46,
      37,
      40,
      33,
      39,
      33,
      31,
      29,
      29,
      21,
      16,
      16,
      17,
      17,
      20,
      14,
      12,
      13
     ],
     "kind": "audio",
     "src": "inputs/Z04-a1.wav",
     "role": "sfx",
     "gain": 1.5136
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the sequence of footsteps, loose paper and the final heavy slap on the table.\n\nsummary:\n[audio reuse] A courier in a navy linen coat places a thick manila folder on a dimly lit wooden table. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A courier in a navy linen coat places a thick manila folder on a dimly lit wooden table. The fixed low camera looks across the empty desk toward a passage. The courier advances from the passage in time with the first dry footsteps from <Audio 1>. A thick folder hangs from his right hand. His dark sleeve enters the light, the paper cover rustles and he drops the folder flat in the foreground on the loud impact near 4.6 seconds. His fingers withdraw and the cream folder stays on the surface.\n\noverall_soundscape:\nUse the recorded steps, shuffle of paper and final sharp impact of <Audio 1>. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 91,
   "people": 1,
   "scene": "",
   "gain": 1.9724
  },
  {
   "id": "Y10",
   "ratio": 0.5476190476190477,
   "title": [
    "Recasting a Dance Performance",
    "舞蹈人物换角"
   ],
   "desc": [
    "A woman in a cream suit follows the original dancer’s steps and hand sweeps. Her red scarf swings as she pivots from side to side.",
    "米白套装的女子跟着原片转身、摆手，红丝巾随她左右旋转。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y10.jpg",
   "file": "media/Y10.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y10-v1.jpg",
     "kind": "video",
     "src": "inputs/Y10-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an adult woman with short chestnut curls, a cream trouser suit, a red silk scarf and dark leather shoes. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A woman pivots between two profiles and smiles. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nFrame the performer from head to toe against the green wall. The door remains at frame right and a warm wall sconce lights the herringbone floor.\n[Shot 1] <Subject 1>, an adult woman with short chestnut curls, a cream trouser suit, a red silk scarf and dark leather shoes, is in the center. She begins in profile facing right. As one hand sweeps outward she pivots on the polished floor, facing the camera at 00:01.600. She continues toward the opposite profile around 00:02.600, her smile spreading. Her feet turn back toward the right, her hands returning to waist height. The scarf gently trails each turn. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA dry scuff of leather against wood on each pivot, a swish of fabric and quiet room tone. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 92,
   "people": 1,
   "scene": "original",
   "gain": 12.5893
  },
  {
   "id": "W10",
   "ratio": 1.826086956521739,
   "title": [
    "German Speech from Text",
    "文本生成德语对白"
   ],
   "desc": [
    "A furniture maker checks a chair and gives her verdict in German. She pauses before adding a quiet “Sehr gut.”",
    "木工师傅看了看椅子，用德语说“正合适”。她停了一会儿，微笑着又说了句“很好”。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W10.jpg",
   "file": "media/W10.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A stationary documentary portrait shows an older German craftswoman (S1) with a silver pixie cut, a forest-green work coat and clear protective glasses. Behind her, pale wooden chair frames line a brightly lit furniture workshop. Her face fills the center of the frame, in even daylight.\n\nShe looks at a new chair just below the lens, tilts her head and nods. In a relaxed female German voice she says, <d>[German] Ja, das passt.</d> She closes her lips and pauses. With a little smile she adds, <d>[German] Sehr gut.</d> Her lips come together again. She looks across the workshop with a satisfied expression.\n\noverall_soundscape:\nLow, distant workshop ventilation, a faint wooden creak and the woman’s clear voice near the camera.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Ja, das passt.",
    "Sehr gut."
   ],
   "order": 96,
   "people": 1,
   "scene": "",
   "gain": 0.9333
  },
  {
   "id": "B493",
   "ratio": 2.5833333333333335,
   "title": [
    "Two-Person Recasting with One Speaker",
    "双人换角与单人发声控制"
   ],
   "desc": [
    "Two men in the park become a woman in a trench coat and a bearded librarian. Only the librarian speaks.",
    "公园里的两名青年换成了穿风衣的女子和白胡子馆员。只有右侧的馆员说话。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/B493.jpg",
   "file": "media/B493.mp4",
   "family": "Video + voices",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/B493-v1.jpg",
     "kind": "video",
     "src": "inputs/B493-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 8.16,
     "wave": [
      84,
      74,
      63,
      41,
      15,
      4,
      4,
      4,
      4,
      4,
      10,
      85,
      91,
      98,
      76,
      74,
      41,
      82,
      74,
      41,
      76,
      75,
      68,
      60,
      45,
      28,
      12,
      4,
      4,
      4,
      4,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      33,
      100,
      73,
      68,
      86,
      93,
      87,
      70,
      69,
      61,
      88,
      36,
      45,
      14,
      4,
      4,
      4,
      71,
      95,
      51,
      69,
      78,
      88,
      71,
      78,
      67,
      64,
      52,
      61,
      64,
      42,
      45,
      19,
      4
     ],
     "kind": "audio",
     "src": "inputs/B493-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.6026
    },
    {
     "num": 2,
     "seconds": 9.44,
     "wave": [
      64,
      59,
      82,
      63,
      25,
      5,
      9,
      13,
      14,
      14,
      11,
      5,
      67,
      73,
      71,
      76,
      61,
      64,
      59,
      53,
      26,
      25,
      67,
      60,
      68,
      64,
      73,
      86,
      71,
      92,
      61,
      46,
      33,
      4,
      15,
      18,
      13,
      36,
      86,
      78,
      64,
      65,
      70,
      82,
      74,
      89,
      60,
      58,
      87,
      59,
      38,
      11,
      5,
      81,
      87,
      76,
      54,
      87,
      88,
      75,
      32,
      57,
      100,
      72,
      70,
      55,
      49,
      49,
      72,
      48,
      49,
      13
     ],
     "kind": "audio",
     "src": "inputs/B493-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.6218
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the middle-aged woman with short grey hair and a beige trench coat, replacing the young man on the left in <Video 1> who wears glasses and a dark navy jacket with a shoulder strap.\n<Subject 2> is the older male librarian with a white beard, glasses, and a tweed blazer, replacing the young man on the right in <Video 1> who wears a blue bomber jacket over a black t-shirt.\n<Video 1> is the source video for the target video edit.\n<Audio 1> is the available voice-timbre reference for <Subject 1>, who has no scheduled speech in this clip.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. <Subject 1> and <Subject 2> replace the two young men in the source video, preserving the original outdoor setting, camera movement, and dialogue timing. <Audio 2> provides the voice timbre for the speaking replacement character. <Audio 1> is available for <Subject 1> but is not used because that subject has no spoken line.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the middle-aged woman's short grey hair and beige trench coat are retained in place of the source person.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the older male librarian's white beard, glasses, and tweed blazer are retained in place of the source person.\n<Video 1> (source video structure and scene): fully_preserved - the original outdoor setting, camera movement, and temporal structure are retained.\n<Audio 1>: reference - supplied for <Subject 1> but not used in this clip because the subject remains silent.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic outdoor scene with natural daylight and a shallow depth of field.\n[Shot 1] The scene opens in a park-like outdoor environment with green trees and bushes in the background. <Subject 1>, the middle-aged woman with short grey hair and a beige trench coat, stands on the left side of the frame, replacing the young man in the dark navy jacket. <Subject 2>, the older male librarian with a white beard, glasses, and a tweed blazer, stands on the right side of the frame, replacing the young man in the blue bomber jacket. The camera remains static, capturing both subjects from the waist up. At 00:01.640, <Subject 2> (S1) begins speaking, using the voice timbre referenced from <Audio 2>, and says, <d>[Chinese] 大明星不是在拍戏吗他这么早回家干嘛.</d> <Subject 1>, listens attentively, her expression neutral, while <Subject 2> maintains a conversational posture with his arms crossed. The dialogue concludes at 00:03.960, and both subjects remain in their positions until the end of the video.\n\noverall_soundscape:\nQuiet outdoor ambience with faint background noise from the park environment continues throughout the video.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "大明星不是在拍戏吗他这么早回家干嘛."
   ],
   "order": 98,
   "people": 2,
   "scene": "",
   "gain": 0.7328
  },
  {
   "id": "X20",
   "ratio": 1.826086956521739,
   "title": [
    "Synchronized Bow from Two Portraits",
    "双人像引导同步鞠躬"
   ],
   "desc": [
    "A man in a checked jacket and a woman in yellow exchange a glance and bow together as the audience applauds.",
    "红色幕布前，格纹西装男子和黄裙女子相视一眼，在掌声中一同鞠躬。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/X20.jpg",
   "file": "media/X20.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X20-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X20-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with short dark hair wearing a gray checked jacket over a light shirt in <Picture 1>.\n<Subject 2> is the woman with a low ponytail wearing a sleeveless yellow dress with a thin dark belt in <Picture 2>.\n\nsummary:\n[reference generation] Two performers share a bow at the edge of the stage. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the man with short dark hair wearing a gray checked jacket over a light shirt from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the woman with a low ponytail wearing a sleeveless yellow dress with a thin dark belt from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A steady waist-up frontal shot frames <Subject 1> on the left and <Subject 2> on the right against deep red velvet curtains. A soft pair of warm spotlights illuminates their faces and picks out the yellow dress. As applause rises the two exchange a glance, turn to face the audience and bend forward together in a measured bow. Their arms hang loosely at their sides, with a clear gap between their bodies. They rise together smiling as the applause continues.\n\noverall_soundscape:\nAudience applause grows in a resonant theater, with a faint shuffle of shoes on the stage. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 99,
   "people": 2,
   "scene": "",
   "gain": 0.3758
  },
  {
   "id": "W05",
   "ratio": 1.826086956521739,
   "title": [
    "Japanese Speech from Text",
    "文本生成日语对白"
   ],
   "desc": [
    "A lantern lights up at dusk. The craftsman turns and quietly calls someone’s attention to it in Japanese.",
    "傍晚，纸灯亮了。老师傅转头，用日语轻声招呼身旁的人来看。"
   ],
   "type": "text",
   "groups": [
    "promptOnly"
   ],
   "poster": "posters/W05.jpg",
   "file": "media/W05.mp4",
   "family": "T2VA",
   "seconds": 4.458,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A static live-action close-up frames an older Japanese man (S1) with silver eyebrows, a navy work coat and a folded white towel around his neck. He stands outside a paper lantern workshop at dusk. A single unlit cream lantern hangs at the right of his face.\n\nThe lantern glows amber, warming his cheek. He looks toward it, then turns slightly toward someone next to the camera. In a gentle, low Japanese voice he says, <d>[Japanese] ほら、明かりがついたよ。</d> His mouth opens naturally through the phrase. He closes his lips, smiles and turns his eyes back to the lantern as it sways.\n\noverall_soundscape:\nA small switch click as the lantern lights, a clear older male voice, and soft evening air in the paper shade.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "ほら、明かりがついたよ。"
   ],
   "order": 100,
   "people": 1,
   "scene": "",
   "gain": 5.188
  },
  {
   "id": "Y07",
   "ratio": 1.7916666666666667,
   "title": [
    "Head Motion and Gaze Transfer",
    "头部动作与视线迁移"
   ],
   "desc": [
    "A muffled knock interrupts a woman at work. She looks toward the window, then lowers her gaze again.",
    "一声闷响传来，长袍女子停下手里的活儿，抬眼望向窗边，片刻后又低下头。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Y07.jpg",
   "file": "media/Y07.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Y07-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/Y07-v1.jpg",
     "kind": "video",
     "src": "inputs/Y07-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with dark hair pinned high and a tan patterned robe with a high collar from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A woman pauses over her work when she hears a noise behind her. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nLive-action medium shot through two dim wooden posts. The lamp at the left rear casts amber reflections on the floorboards. Through the window on the right the night looks blue. Preserve the layout of the illustrated room in realistic wood and glass.\n[Shot 1] <Subject 1>, a woman with dark hair pinned high and a tan patterned robe with a high collar, is in the center. Kneeling between the posts, she reaches low toward frame right and returns to her task. At about 00:02.100 a floorboard creaks. Her head and shoulders turn sharply toward the upper right. Keep her alert side glance in profile for a moment. She then lowers her chin, eyes returning to her hands before the end. The camera stays still and her mouth stays closed. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA quiet wooden interior, cloth sliding across a knee and a short wood creak just before the head turn.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 103,
   "people": 1,
   "scene": "original",
   "gain": 0.6998
  },
  {
   "id": "Z14",
   "ratio": 2.1052631578947367,
   "title": [
    "Last-Frame Control with a Mixed Track",
    "尾帧与混合音轨控制"
   ],
   "desc": [
    "A woman clutches her robe and turns at a sound. As the score rises, she lowers her sleeve and faces her companion in the pose from the final frame.",
    "女子闻声揪住衣襟，回头望向庭院。配乐渐强，她放下衣袖，转向同伴，画面落在给定的尾帧上。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/Z14.jpg",
   "file": "media/Z14.mp4",
   "family": "RA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Z14-i1.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 6.171,
     "wave": [
      100,
      90,
      74,
      68,
      70,
      66,
      59,
      59,
      64,
      65,
      60,
      55,
      55,
      56,
      55,
      57,
      63,
      60,
      60,
      60,
      56,
      59,
      58,
      54,
      51,
      54,
      51,
      55,
      66,
      64,
      58,
      61,
      63,
      61,
      61,
      63,
      60,
      63,
      70,
      65,
      63,
      68,
      70,
      73,
      73,
      71,
      74,
      79,
      75,
      75,
      77,
      78,
      79,
      78,
      76,
      74,
      73,
      69,
      69,
      66,
      65,
      62,
      59,
      61,
      60,
      62,
      63,
      62,
      62,
      62,
      66,
      62
     ],
     "kind": "audio",
     "src": "inputs/Z14-a1.wav",
     "role": "full",
     "gain": 1.8836
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the exact closing view of [Shot 1].\n<Audio 1> is the complete scene soundtrack with a quick breath, birds and a rising musical swell.\n\nsummary:\n[last frame completion + audio reuse] In a courtyard a woman in bright pink catches her breath, then faces her companion as the view settles into <Picture 1>. The original mix comes from <Audio 1>.\n\nretention_analysis:\n<Picture 1> (last frame): fully_preserved - match the two women, their robes, their positions on the steps and the columns as the shot ends.\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A continuous daylight medium two-shot looks across stone steps to red columns. The woman with the flower in her hair on the left gasps with the opening breath in <Audio 1> and lifts one sleeve toward her chest. The woman in pale pink on the right watches. With the swell in the recording, the first woman looks toward a sound beyond the columns, exhales and lowers the sleeve. Her gaze comes back to her companion. End exactly on <Picture 1>, matching both women and the stone terrace. Neither speaks.\n\noverall_soundscape:\nUse the complete recorded air, breath and distant birds in <Audio 1>.\n\nnon_diegetic_music:\nKeep the original background score embedded in <Audio 1> exactly as recorded.",
   "lines": [],
   "order": 105,
   "people": 2,
   "scene": "",
   "gain": 2.1627
  },
  {
   "id": "D-01",
   "ratio": 1.826086956521739,
   "title": [
    "Split into Two Pose Tracks",
    "拆成两条骨架"
   ],
   "desc": [
    "Each friend follows a separate pose video. One lifts the other’s wrist and they high-five by the bicycle racks.",
    "两人各用一条骨架视频。右侧的同学托起对方手腕，两人在自行车棚前击掌。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/D-01.jpg",
   "file": "media/D-01.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/D-01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/D-01-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/D-01-v1.jpg",
     "kind": "video",
     "src": "inputs/D-01-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/D-01-v2.jpg",
     "kind": "video",
     "src": "inputs/D-01-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with a low braid and a red hair clip in a blue-and-white gingham shirt with a purple backpack. Use <Picture 1> for appearance and <Video 1> for body posture and movement.\n<Subject 2> is the woman in a blue-and-white tracksuit with a ponytail and a beige backpack with pink straps. Use <Picture 2> for appearance and <Video 2> for body posture and movement.\n\nsummary:\n[reference generation] Among parked bicycles at night, <Subject 2> offers a high-five. <Subject 1> returns it and their hands briefly clasp before they lower their arms. Body posture and movement follow <Video 1> for <Subject 1> and <Video 2> for <Subject 2>.\n\nretention_analysis:\n<Subject 1>: fully_preserved - In [Shot 1], retain the appearance of the woman with a low braid and a red hair clip in a blue-and-white gingham shirt with a purple backpack, using <Picture 1> as the visual reference. Follow <Video 1> for raising her hand to meet the other woman's palm and lowering her arm afterward.\n<Subject 2>: fully_preserved - In [Shot 1], retain the appearance of the woman in a blue-and-white tracksuit with a ponytail and a beige backpack with pink straps, using <Picture 2> as the visual reference. Follow <Video 2> for holding her left palm up, patting the other woman's arm with her right hand, and then lowering her arms.\n\ndetailed_description:\nThe nighttime framing keeps the two women sharp against the softly blurred bicycles.\n[Shot 1] A static, eye-level medium shot with a shallow depth of field frames two young East Asian women standing face-to-face in profile at night amid rows of parked bicycles under a concrete pillar. <Subject 1> on the left has dark hair in a low braid with bangs and a red clip, wearing a blue-and-white gingham button-up over a white collared shirt, light gray pants, and a purple backpack. <Subject 2> on the right has dark hair in a ponytail with a pink-and-blue tie and bangs, wearing a blue-and-white tracksuit jacket, matching pants, and a beige backpack with pink straps. Warm streetlights and cool ambient lighting illuminate them against the dark, tree-lined background, creating a warm, nostalgic atmosphere.\n\nInitially, the woman on the right holds her left hand up for a high-five, smiling gently at the woman on the left, who stands with her arms down and a reserved expression. The woman on the right then reaches out with her right hand to lightly pat the other woman's right upper arm before lowering it. In response, the woman on the left raises her right hand and claps it against the woman on the right's upheld left palm in a high-five. Their hands briefly clasp at the peak of the motion before both women lower their arms to their sides as the woman on the right's smile widens.\n\nThroughout the clip, slow, sentimental non-diegetic background music plays, featuring sustained keyboard chords, a gentle drumbeat, bass, and a wordless, melancholic vocal humming melody that swells softly and continues until the end, with no diegetic sounds audible.\n\noverall_soundscape:\nNo diegetic sounds are audible.\n\nnon_diegetic_music:\nSlow sentimental keyboard chords, drumbeat, bass, and wordless humming swell softly.",
   "lines": [],
   "order": 106,
   "people": 2,
   "variation": {
    "base": "J-01",
    "dimension": "skeleton",
    "cn": "两张人像和动作来源相同。A 把两人的骨架合在一条视频里，B 为每人单独输入一条。B 稍晚抬腕，两版几乎同时击掌。",
    "en": "Both versions use the same portraits and motion. A combines both poses in one video. B uses a track per person. The wrist lifts slightly later in B, but the high-fives land almost together."
   },
   "scene": "",
   "gain": 0.4624
  },
  {
   "id": "Y13",
   "ratio": 1.826086956521739,
   "title": [
    "Two-Person Expression Transfer",
    "双人表情迁移"
   ],
   "desc": [
    "With his arm around her shoulders, the man glances ahead and turns back to her. Both smile as traffic passes in the distance.",
    "男子搭着女子的肩膀，朝前看了一眼，又转头看她。远处传来车声，两人都笑了起来。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Y13.jpg",
   "file": "media/Y13.mp4",
   "family": "RV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Y13-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/Y13-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/Y13-v1.jpg",
     "kind": "video",
     "src": "inputs/Y13-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a man with short black hair and a navy shirt from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a woman with straight shoulder-length dark hair and a soft pink knit top from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] Two friends exchange a smile with an arm around the shoulders. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nA steady chest-up two-shot shows two friends together in the evening street. Distant lamps make soft yellow circles against the cool blue background.\n[Shot 1] <Subject 1>, a man with short black hair and a navy shirt, is on the left. <Subject 2>, a woman with straight shoulder-length dark hair and a soft pink knit top, is on the right. His arm rests across her shoulders with the hand visible beyond her far shoulder. He studies her face, then glances ahead near 00:01.000 and breaks into a grin. She looks slightly upward and begins smiling too. Just after 00:02.000 he turns toward her again. They share a quiet chuckle, keeping their shoulders together. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nDistant evening traffic, fabric brushing at the shoulders and a short soft chuckle without words.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 107,
   "people": 2,
   "scene": "original",
   "gain": 1.7179
  },
  {
   "id": "Z07",
   "ratio": 2.736842105263158,
   "title": [
    "Speech-Driven Facial Animation",
    "对白录音驱动表情生成"
   ],
   "desc": [
    "An elderly diner raises his chin and protests that the dish is out of reach. His complaint ends in a grin.",
    "老人抬起下巴，辩解说自己够不着那盘菜，问完咧嘴笑了。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z07.jpg",
   "file": "media/Z07.mp4",
   "family": "TA2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "seconds": 3.703,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      14,
      36,
      84,
      93,
      93,
      72,
      80,
      81,
      70,
      54,
      61,
      70,
      68,
      70,
      66,
      45,
      48,
      32,
      54,
      91,
      98,
      97,
      94,
      76,
      85,
      94,
      79,
      91,
      78,
      69,
      66,
      89,
      100,
      96,
      97,
      95,
      83,
      53,
      46,
      44,
      61,
      95,
      73,
      67,
      92,
      77,
      62,
      76,
      95,
      74,
      86,
      80,
      70,
      63,
      77,
      96,
      86,
      87,
      54,
      78,
      89,
      78,
      67,
      57
     ],
     "kind": "audio",
     "src": "inputs/Z07-a1.wav",
     "role": "speech",
     "gain": 0.6998
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the recorded voice and words of the diner (S1).\n\nsummary:\n[audio reuse] An elderly diner (S1) with a broad face and silver buzz cut protests at a family meal. The timing of the recorded performance comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] An elderly diner (S1) with a broad face and silver buzz cut protests at a family meal. A clean, eye-level medium close-up frames him in a faded blue overshirt, with a ceramic dish blurred low in the foreground. He raises his eyebrows and projects the recorded line from <Audio 1>, <d>[Chinese] 再者说了，我要是能够着，我能不动筷吗？</d> He tips his chin toward a dish beyond the camera and opens his mouth wide on the question. His lips settle into a rueful grin. His hands remain below frame.\n\noverall_soundscape:\nUse the expressive original dialogue of <Audio 1> against a quiet dining room.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "再者说了，我要是能够着，我能不动筷吗？"
   ],
   "order": 108,
   "people": 1,
   "scene": "",
   "gain": 0.5495
  },
  {
   "id": "Z27",
   "ratio": 2.1052631578947367,
   "title": [
    "Speech and Sound Effect Control",
    "对白与音效分轨控制"
   ],
   "desc": [
    "A carpenter hears a creak outside his window. He calls out, glances to one side and waits.",
    "窗外传来吱响，木匠问了一声“谁呀？”，随即朝画面左侧望去，等着回应。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z27.jpg",
   "file": "media/Z27.mp4",
   "family": "TA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "seconds": 4.968,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      6,
      16,
      44,
      70,
      100,
      81,
      44,
      32,
      18,
      14,
      11,
      7,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Z27-a1.wav",
     "role": "speech",
     "gain": 1.4289
    },
    {
     "num": 2,
     "seconds": 6.288,
     "wave": [
      7,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      7,
      38,
      18,
      6,
      5,
      5,
      29,
      59,
      8,
      6,
      11,
      4,
      4,
      4,
      4,
      7,
      7,
      4,
      5,
      4,
      4,
      4,
      4,
      27,
      4,
      48,
      70,
      72,
      63,
      71,
      63,
      72,
      70,
      64,
      67,
      71,
      65,
      63,
      66,
      62,
      65,
      67,
      80,
      76,
      80,
      69,
      69,
      66,
      71,
      64,
      63,
      71,
      67,
      56,
      62,
      69,
      62,
      63,
      70,
      83,
      83,
      81,
      100
     ],
     "kind": "audio",
     "src": "inputs/Z27-a2.wav",
     "role": "sfx",
     "gain": 12.5893
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the short recorded call of the carpenter (S1).\n<Audio 2> is the quiet creaks and movement from the yard.\n\nsummary:\n[audio reuse] A carpenter calls out after hearing movement. His voice follows <Audio 1> and the outside sounds follow <Audio 2>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n<Audio 2>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A static close-up frames a bearded man (S1) in a denim apron facing the camera beside a window in a wood shop. He pauses and listens to the sounds in <Audio 2>. His eyes flick to the door. As the original line starts in <Audio 1>, he looks toward the unseen visitor and calls <d>[Chinese] 谁呀？</d> His lips close and he waits.\n\noverall_soundscape:\nCopy <Audio 1> and <Audio 2> in sync with each other.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "谁呀？"
   ],
   "order": 109,
   "people": 1,
   "scene": "",
   "gain": 1.9724
  },
  {
   "id": "Z20",
   "ratio": 2.4,
   "title": [
    "Voice Transfer for an Invitation",
    "指定音色生成邀请语"
   ],
   "desc": [
    "By a moon gate, a young woman invites her visitor to smell the osmanthus. She looks up at the orange blossoms with a smile.",
    "月洞门前，绿衣女子请来客闻一闻桂花香，随后抬眼望向花枝，露出微笑。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z20.jpg",
   "file": "media/Z20.mp4",
   "family": "TA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "seconds": 4.24,
     "wave": [
      6,
      80,
      93,
      89,
      80,
      70,
      77,
      65,
      93,
      92,
      73,
      61,
      56,
      42,
      34,
      21,
      15,
      53,
      70,
      56,
      90,
      80,
      79,
      65,
      80,
      71,
      69,
      59,
      49,
      45,
      70,
      78,
      67,
      58,
      56,
      89,
      93,
      77,
      60,
      13,
      19,
      4,
      4,
      4,
      66,
      78,
      40,
      37,
      55,
      57,
      58,
      77,
      76,
      83,
      80,
      52,
      100,
      48,
      43,
      65,
      68,
      76,
      68,
      60,
      26,
      13,
      8,
      14,
      79,
      78,
      21,
      14
     ],
     "kind": "audio",
     "src": "inputs/Z20-a1.wav",
     "role": "voice",
     "gain": 1.5311
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre sample for a young court attendant (S1).\n\nsummary:\n[audio reference] A young court attendant speaks a new line in the voice of <Audio 1>. \n\nretention_analysis:\n<Audio 1>: reference - use the speaker’s vocal timbre and delivery to say the new words in the shot description. The sample is for voice identity only.\n\ndetailed_description:\n[Shot 1] A motionless close-up frames the attendant in a pale green silk jacket beside a moon gate. Orange osmanthus blossoms glow softly behind her. Her eyes lift to a visitor just left of camera. With a clear view of the lips, the speaker (S1) says in the timbre of <Audio 1>, <d>[Chinese] 您闻，院里的桂花又开了。</d> She pauses after the first two words. She closes her lips in a small smile and glances up at the flowers.\n\noverall_soundscape:\nRustling branches, well below the voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "您闻，院里的桂花又开了。"
   ],
   "order": 110,
   "people": 1,
   "scene": "",
   "gain": 0.3388
  },
  {
   "id": "Z22",
   "ratio": 2.4,
   "title": [
    "Voice Transfer for Instructions",
    "指定音色生成操作说明"
   ],
   "desc": [
    "A watchmaker tells his customer that one more turn should get the watch running. He looks up, smiles and returns to his work.",
    "钟表匠告诉客人，再上紧一圈就能走了。他抬头笑了笑，又低头忙起来。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z22.jpg",
   "file": "media/Z22.mp4",
   "family": "TA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "seconds": 3.28,
     "wave": [
      4,
      4,
      4,
      25,
      57,
      70,
      53,
      47,
      44,
      33,
      36,
      47,
      54,
      52,
      51,
      57,
      56,
      46,
      29,
      32,
      53,
      49,
      20,
      9,
      61,
      76,
      49,
      43,
      56,
      55,
      47,
      37,
      25,
      33,
      23,
      17,
      22,
      38,
      30,
      23,
      20,
      14,
      7,
      4,
      4,
      4,
      4,
      4,
      6,
      6,
      19,
      86,
      100,
      62,
      58,
      62,
      56,
      51,
      46,
      49,
      47,
      32,
      25,
      20,
      20,
      29,
      27,
      12,
      9,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Z22-a1.wav",
     "role": "voice",
     "gain": 1.3032
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre sample for a man in his fifties with a pepper-gray beard (S1).\n\nsummary:\n[audio reference] A man in his fifties with a pepper-gray beard speaks a new line in the voice of <Audio 1>. \n\nretention_analysis:\n<Audio 1>: reference - use the speaker’s vocal timbre and delivery to say the new words in the shot description. The sample is for voice identity only.\n\ndetailed_description:\n[Shot 1] In a quiet watch repair shop a warm desk light illuminates the man in a leather apron. A fixed close-up shows him looking down at a movement on the bench. He looks up toward the customer and speaks with quiet satisfaction. With a clear view of the lips, the speaker (S1) says in the timbre of <Audio 1>, <d>[Chinese] 再上紧一圈，就能走了。</d> He smiles with his lips together and looks down again.\n\noverall_soundscape:\nQuiet, close ticking from the wall behind him.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "再上紧一圈，就能走了。"
   ],
   "order": 111,
   "people": 1,
   "scene": "",
   "gain": 0.631
  },
  {
   "id": "Y05",
   "ratio": 0.55,
   "title": [
    "Motion Transfer to a Runner",
    "健身动作换角与换景"
   ],
   "desc": [
    "A runner in blue brings a dancer’s steps to the track. He crosses his feet, then balances on one leg and reaches up with each hand in turn.",
    "室内舞步搬到室外跑道。蓝衣男子交叉换步，单脚站稳，左右手交替举过头顶。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y05.jpg",
   "file": "media/Y05.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y05-v1.jpg",
     "kind": "video",
     "src": "inputs/Y05-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an athletic adult man with a shaved head, a cobalt running jacket, white track trousers and blue trainers. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A runner warms up with a series of high knee lifts. Text specifies the new cast. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nMorning sun grazes an outdoor running track. The red surface fills the foreground with pale empty bleachers softly out of focus behind. The fixed vertical camera includes his feet and the space above his hands.\n[Shot 1] <Subject 1>, an athletic adult man with a shaved head, a cobalt running jacket, white track trousers and blue trainers, is in the center. He begins upright, opens his elbows and bounces onto the balls of his feet. His hands settle near his waist as he crosses one foot in front of the other. He raises alternating knees, landing with short rubber scuffs. Over the last second his arms sweep up while he balances with one bent knee raised. Match the height of each small hop and each change of support to the figure in <Video 1>. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nSoft morning wind outside the stadium. Short taps and rubber scuffs follow the steps on the running track. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 112,
   "people": 1,
   "scene": "new",
   "gain": 4.4668
  },
  {
   "id": "X14",
   "ratio": 2.1904761904761907,
   "title": [
    "Last-Frame Control of Dining Gestures",
    "尾帧约束用餐动作"
   ],
   "desc": [
    "A dish clinks. The man in gold lifts a bite to inspect it, and the woman smiles over her bowl as the scene settles into the supplied final frame.",
    "碗碟轻响，金袍男子拈起一小块食物细看。女子捧着碗，笑着抬起另一只手，画面落在给定的尾帧上。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X14.jpg",
   "file": "media/X14.mp4",
   "family": "R2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X14-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 4.12-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a warm stationary two-shot in a room lit by amber lamps. At the left a man in a tall dark hat and patterned gold robe looks down at his meal. At right a woman in russet and green holds a dark bowl. A light clink comes from the table. The man raises a small morsel in his right hand and studies it. Steam curls gently upward from the brass kettle between them. The woman follows the morsel with her eyes, lifts her free hand and smiles. End with the bowl, hands, kettle and two profiles positioned precisely as in <Picture 1>.\n\noverall_soundscape:\nLow room ambience, one light porcelain clink, a soft hiss of steam from the table and a whisper of silk. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 113,
   "people": 2,
   "scene": "",
   "gain": 4.2658
  },
  {
   "id": "X18",
   "ratio": 2.0,
   "title": [
    "Last-Frame Control of a Head Turn",
    "尾帧约束转头动作"
   ],
   "desc": [
    "Footsteps make the woman turn toward the doorway. As they fade, she faces the man again, exhales and lowers her gaze to match the final frame.",
    "门外响起脚步声，女子转身倾听。声音渐远，她回身看向面前的男子，松了口气，垂下眼睛，回到给定的尾帧。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/X18.jpg",
   "file": "media/X18.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X18-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 5.17-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a locked over-the-shoulder shot faces a woman in a pale blue denim shirt with her hair tied back. The right foreground contains the shoulder and back of the head of a man facing her. A beige door stands behind them beside green and white tiles. As footsteps approach from the hall the woman turns her head toward the door and listens, holding her breath. The steps fade away. She turns back toward the man, exhales and looks down, bringing her face, collar and the man’s shoulder into the precise final composition of <Picture 1>.\n\noverall_soundscape:\nA quiet room, hard-soled footsteps approaching and receding beyond the door, and a close exhale. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 114,
   "people": 2,
   "scene": "",
   "gain": 7.7625
  },
  {
   "id": "Y04",
   "ratio": 2.4,
   "title": [
    "Recasting a Two-Person Reaction",
    "双人换角与笑容保留"
   ],
   "desc": [
    "Two friends lean over a phone on the sofa. She sits back and claps once as he smiles at the screen.",
    "两人挤在沙发上看手机。黄衣女子笑着坐直，清脆地拍了一下手，握着手机的男子也笑了。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y04.jpg",
   "file": "media/Y04.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y04-v1.jpg",
     "kind": "video",
     "src": "inputs/Y04-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with a copper bob, round clear glasses and a bright ochre sweater. Transfer the movement, gaze and expression of the performer on the left in <Video 1> to this person.\n<Subject 2> is a young man with dark curls wearing a navy sweatshirt. Transfer the movement, gaze and expression of the performer on the right in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] One friend sits back and applauds while the other keeps playing on a phone. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the left in <Video 1>. Give the new character the appearance described in the prompt.\n<Subject 2> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the right in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nA steady medium two-shot holds the leather sofa, desk lamp and pale curtains in the original lounge. Warm light falls across the two faces.\n[Shot 1] <Subject 1>, a woman with a copper bob, round clear glasses and a bright ochre sweater, is on the left. <Subject 2>, a young man with dark curls wearing a navy sweatshirt, is on the right. Both lean close to the same phone. The man holds it horizontally with both hands while his thumbs tap the screen. Around 00:02.100 the woman sits upright with a grin. She raises both hands, brings her palms together in a short burst of audible applause around 00:03.400 and lowers them, still smiling. The man keeps his eyes on the phone and smiles just a little. Neither speaks. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nSoft fingertip taps, a leather cushion shifting and crisp handclaps at palm contact, all close to the camera.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 115,
   "people": 2,
   "scene": "original",
   "gain": 0.6095
  },
  {
   "id": "Z06b",
   "ratio": 2.0454545454545454,
   "title": [
    "Speech Timing from a Recording",
    "录音驱动说话节奏"
   ],
   "desc": [
    "Inside a field tent, an expedition leader tells his team that every second counts. He pauses, then asks them to work together.",
    "帐篷里，领队叮嘱大家一定要争分夺秒。他看着队友，停了一拍，又说了一句“一起努力”。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/Z06b.jpg",
   "file": "media/Z06b.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 5.257,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      9,
      50,
      51,
      61,
      47,
      31,
      43,
      88,
      81,
      39,
      71,
      77,
      38,
      50,
      77,
      71,
      37,
      27,
      23,
      16,
      13,
      13,
      13,
      13,
      13,
      12,
      13,
      12,
      13,
      12,
      13,
      40,
      69,
      51,
      37,
      100,
      88,
      56,
      93,
      73,
      36,
      35,
      37,
      21,
      14,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Z06b-a1.wav",
     "role": "speech",
     "gain": 0.7762
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the original Mandarin dialogue of the expedition leader (S1).\n\nsummary:\n[audio reuse] An expedition leader (S1) addresses his team inside a field tent. The timing of the recorded performance comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] An expedition leader (S1) addresses his team inside a field tent. A static, eye-level close-up frames a Chinese man in his forties in a rust-colored down jacket. Light through the canvas makes his entire face visible. A folded map and hanging lamp are soft shapes behind him. At 0.7 seconds his chin lifts and he speaks directly to a companion beside the camera, following <Audio 1> exactly, <d>[Chinese] 一定要争分夺秒。</d> His lips meet as he studies the listener in the long pause. At about 3.9 seconds he says <d>[Chinese] 一起努力。</d> He gives one short nod as he closes his mouth.\n\noverall_soundscape:\nKeep <Audio 1> clear in the foreground with faint wind behind the tent.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "一定要争分夺秒。",
    "一起努力。"
   ],
   "order": 116,
   "people": 1,
   "scene": "",
   "gain": 0.7328
  },
  {
   "id": "L08",
   "ratio": 2.0,
   "title": [
    "Walking with Reference Music",
    "配乐引导行走生成"
   ],
   "desc": [
    "A man in a blue sweater slows beside a white sail. He looks up and smiles as a strip of turquoise water comes into view.",
    "蓝衣男子走到白帆旁，放慢脚步，抬头微笑。帆下露出一线碧蓝的海水。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/L08.jpg",
   "file": "media/L08.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/L08-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 5.2,
     "wave": [
      73,
      91,
      93,
      94,
      88,
      81,
      78,
      83,
      79,
      75,
      74,
      74,
      74,
      96,
      91,
      86,
      84,
      77,
      76,
      74,
      75,
      74,
      75,
      75,
      79,
      81,
      97,
      86,
      75,
      67,
      70,
      58,
      54,
      54,
      83,
      93,
      87,
      88,
      90,
      96,
      97,
      100,
      98,
      93,
      73,
      88,
      77,
      78,
      96,
      86,
      86,
      69,
      77,
      80,
      72,
      67,
      69,
      71,
      70,
      68,
      69,
      73,
      80,
      76,
      68,
      61,
      57,
      41,
      28,
      25,
      19,
      11
     ],
     "kind": "audio",
     "src": "inputs/L08-a1.wav",
     "role": "music",
     "gain": 0.5309
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the adult man with short brown hair, a cobalt quarter-zip sweater, pale trousers and a wristwatch from <Picture 1>.\n<Audio 1> is the supplied instrumental score and the only sound in the target video.\n\nsummary:\n[reference generation + audio reuse] <Subject 1> from <Picture 1> looks up as a white sail fills with wind above a seaside walkway. <Audio 1> supplies the entire 5.167-second soundtrack.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the identity, hair and clothing visible in <Picture 1>.\n<Audio 1>: fully_copy - Use the complete original signal of <Audio 1> one-to-one as the final soundtrack. Preserve every phrase, the original melody, instrumental timbres, tempo, dynamics and timing.\n\ndetailed_description:\n[Shot 1] Live-action on an open wooden walkway alongside a sail loft. Track smoothly beside <Subject 1> in a waist-up profile facing left. His cobalt sweater stands out against a sunlit white sail suspended in the background. He takes three strides, arms swinging loosely. The sail fills in a gust, its curved shadow sweeping across his shoulder. He slows, turns into three-quarter view and looks upward along the mast. The camera eases to a stop as his expression softens into a closed-mouth smile. A narrow strip of turquoise sea appears below the lifting canvas. No one speaks or mouths words. From the opening frame to the final frame, <Audio 1> plays alone in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, narration, singing, breaths, vocalizations, room tone, outdoor ambience, action sounds or effects. There are no other audio tracks.\n\nnon_diegetic_music:\nThe audience hears <Audio 1> as the sole foreground score. Reuse it in full from 0.00 seconds to the end, keeping the melody, timbre, rhythm and volume changes unchanged, with no remix, looping, cuts or added fades.",
   "lines": [],
   "order": 118,
   "people": 1,
   "scene": "",
   "gain": 0.6166
  },
  {
   "id": "G01b",
   "ratio": 1.6666666666666667,
   "title": [
    "Keyframe Animation with Music",
    "首尾帧与配乐控制视线变化"
   ],
   "desc": [
    "A woman looks up from her phone toward the river. Her hair sweeps across her shoulders as she turns back to the screen.",
    "她从手机上抬起头，望向河对岸。转身时长发拂过肩头，她重新低头看向屏幕。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/G01b.jpg",
   "file": "media/G01b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/G01b-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/G01b-i2.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      83,
      93,
      84,
      73,
      57,
      83,
      88,
      75,
      85,
      78,
      68,
      93,
      92,
      79,
      98,
      100,
      95,
      93,
      92,
      88,
      86,
      85,
      83,
      82,
      83,
      84,
      86,
      88,
      88,
      87,
      86,
      82,
      78,
      73,
      70,
      66,
      63,
      61,
      59,
      57,
      56,
      56,
      54,
      52,
      49,
      45,
      42,
      37,
      30,
      19,
      14,
      15,
      14,
      12,
      11,
      10,
      10,
      8,
      7,
      7,
      6,
      6,
      5,
      5,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/G01b-a1.wav",
     "role": "music",
     "gain": 0.5957
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the first frame of [Shot 1], the exact opening frame at 0.00 seconds.\n<Picture 2> is the last frame of [Shot 1], the exact closing frame at 5.88 seconds.\n<Subject 1> is the adult woman seen in <Picture 1> and <Picture 2>, with straight brown hair, bangs, a pale chevron knit sweater and a white shoulder tote.\n<Audio 1> is the complete instrumental score, the only audio track for [Shot 1].\n\nsummary:\n[keyframe completion + audio reuse] <Subject 1> glances across the river and turns back to her phone. <Picture 1> and <Picture 2> anchor the beginning and end. <Audio 1> supplies the entire 5.875-second soundtrack.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - Match the entire composition, lighting and visible details at the opening frame.\n<Picture 2> ([Shot 1] last frame): fully_preserved - Match the entire composition, lighting and visible details at the closing frame.\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her face, hair, sweater, tote and phone consistent across both frames.\n<Audio 1>: fully_copy - Reuse the complete signal of <Audio 1> one-to-one as the entire final soundtrack, with its original melody, timbre, rhythm, dynamics and timing intact.\n\ndetailed_description:\n[Shot 1] Live-action daylight footage opens exactly on <Picture 1>. Pink flowers drift out of focus on the left, framing <Subject 1> from behind at the right of the river wall. She holds a small phone in both hands. Her head rises as she looks across the water, and the tips of her hair lift in the breeze. She takes one short step to her left and slowly turns her shoulders toward the camera. The tote swings against her hip. She looks down at the screen again in three-quarter view. The camera stays fixed and the shot settles precisely on <Picture 2>, including her position beside the stone post and the blurred riverbank beyond. Lips stay closed throughout. From the opening frame to the last, only <Audio 1> plays in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, singing, vocalizations, breaths, environmental ambience, movement sounds or sound effects. No additional audio layers.\n\nnon_diegetic_music:\n<Audio 1> is the sole audience-only score. Play it in full from 0.00 seconds through the end of the shot. Preserve the source melody, instrumental timbres, tempo, phrasing and changes in volume exactly, with no remixing, looping, cuts or added fades.",
   "lines": [],
   "order": 120,
   "people": 1,
   "scene": "",
   "gain": 0.6237
  },
  {
   "id": "G07b",
   "ratio": 1.7916666666666667,
   "title": [
    "Gaze Tracking with Reference Music",
    "人像与配乐引导视线跟随"
   ],
   "desc": [
    "A blue butterfly rises beside a white blossom. The woman follows it with her eyes and smiles as it flies out of view.",
    "蓝蝶从白花旁飞起。她的视线随着蝴蝶上移，微微抬起下巴，在它飞出画面时露出笑容。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/G07b.jpg",
   "file": "media/G07b.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/G07b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 5.2,
     "wave": [
      55,
      88,
      89,
      73,
      74,
      70,
      73,
      82,
      77,
      66,
      79,
      87,
      88,
      85,
      87,
      88,
      95,
      89,
      79,
      76,
      79,
      87,
      82,
      84,
      89,
      82,
      76,
      73,
      81,
      81,
      85,
      88,
      92,
      93,
      92,
      90,
      87,
      84,
      90,
      95,
      97,
      92,
      100,
      97,
      92,
      97,
      95,
      88,
      88,
      67,
      69,
      67,
      64,
      82,
      89,
      79,
      78,
      65,
      47,
      40,
      43,
      37,
      36,
      29,
      28,
      21,
      21,
      19,
      18,
      13,
      10,
      7
     ],
     "kind": "audio",
     "src": "inputs/G07b-a1.wav",
     "role": "music",
     "gain": 0.4365
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the adult woman in <Picture 1>, with chestnut bangs, a low ponytail, small earrings and a dark olive velvet top.\n<Audio 1> is the complete instrumental score, the only audio track for [Shot 1].\n\nsummary:\n[reference generation + audio reuse] The woman from <Picture 1>, <Subject 1>, follows a blue butterfly with her gaze in a conservatory. <Audio 1> supplies the entire 5.167-second soundtrack.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her facial features, ponytail, fringe, earrings and olive fabric faithful to <Picture 1>.\n<Audio 1>: fully_copy - Reuse the complete signal of <Audio 1> one-to-one as the entire final soundtrack, with its original melody, timbre, rhythm, dynamics and timing intact.\n\ndetailed_description:\n[Shot 1] Live-action macro portrait, a fixed camera frames <Subject 1> on the right against softly blurred green leaves and white conservatory arches. She is looking down toward her left shoulder. A single blue butterfly rises from a white blossom beside her shoulder and flutters into the clear space to the left of her face. Her eyes track it upward before her chin lifts and her head turns a little to the left. Sunlight catches her earring. The butterfly climbs past the upper left corner. Her eyes linger there and she gives a quiet closed-lip smile. The focus stays on her face. Lips stay closed throughout. From the opening frame to the last, only <Audio 1> plays in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, singing, vocalizations, breaths, environmental ambience, movement sounds or sound effects. No additional audio layers.\n\nnon_diegetic_music:\n<Audio 1> is the sole audience-only score. Play it in full from 0.00 seconds through the end of the shot. Preserve the source melody, instrumental timbres, tempo, phrasing and changes in volume exactly, with no remixing, looping, cuts or added fades.",
   "lines": [],
   "order": 121,
   "people": 1,
   "scene": "",
   "gain": 0.5623
  },
  {
   "id": "G02",
   "ratio": 1.6666666666666667,
   "title": [
    "Character Exit with Reference Music",
    "尾帧与配乐控制人物离场"
   ],
   "desc": [
    "A woman in an indigo kimono walks left across the sunlit room. She slips behind a sliding screen, leaving the garden in view.",
    "身穿靛色和服的女子从洒满阳光的房间向左走去。她隐入纸门后，庭院留在画面里。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/G02.jpg",
   "file": "media/G02.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/G02-i1.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      84,
      91,
      86,
      81,
      77,
      75,
      79,
      76,
      75,
      73,
      71,
      69,
      86,
      82,
      79,
      78,
      75,
      56,
      92,
      82,
      77,
      75,
      72,
      81,
      82,
      79,
      75,
      74,
      71,
      94,
      100,
      93,
      90,
      87,
      82,
      78,
      94,
      87,
      86,
      86,
      84,
      83,
      83,
      80,
      78,
      74,
      71,
      73,
      77,
      72,
      72,
      69,
      67,
      61,
      43,
      27,
      21,
      17,
      13,
      10,
      9,
      7,
      7,
      5,
      5,
      5,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/G02-a1.wav",
     "role": "music",
     "gain": 0.4121
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the last frame of [Shot 1], the exact closing frame at 5.88 seconds.\n<Subject 1> is an adult woman with her hair pinned up, wearing an indigo kimono with a wide ivory sash.\n<Audio 1> is the complete instrumental score, the only audio track for [Shot 1].\n\nsummary:\n[keyframe completion + audio reuse] <Subject 1> crosses the veranda toward the left, revealing the quiet garden in the final frame <Picture 1>. <Audio 1> supplies the entire 5.875-second soundtrack.\n\nretention_analysis:\n<Picture 1> ([Shot 1] last frame): fully_preserved - Match the entire composition, lighting and visible details at the closing frame.\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the indigo sleeves, pale sash and pinned hair until she leaves the frame.\n<Audio 1>: fully_copy - Reuse the complete signal of <Audio 1> one-to-one as the entire final soundtrack, with its original melody, timbre, rhythm, dynamics and timing intact.\n\ndetailed_description:\n[Shot 1] Live-action, a wide stationary shot looks through a warm timber room toward a bright garden. A round amber pendant hangs above straw floor mats. <Subject 1> stands on the wooden veranda just right of center in three-quarter back view. She turns to her left and walks across the opening at an even pace. Her loose sleeves swing gently in opposition to her steps. At the left post she looks once into the garden and continues behind the sliding screen. By the final half second she is fully out of frame. The undisturbed room, garden stones, roof beams and yellow pendant align exactly with <Picture 1>. Lips stay closed throughout. From the opening frame to the last, only <Audio 1> plays in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, singing, vocalizations, breaths, environmental ambience, movement sounds or sound effects. No additional audio layers.\n\nnon_diegetic_music:\n<Audio 1> is the sole audience-only score. Play it in full from 0.00 seconds through the end of the shot. Preserve the source melody, instrumental timbres, tempo, phrasing and changes in volume exactly, with no remixing, looping, cuts or added fades.",
   "lines": [],
   "order": 122,
   "people": 1,
   "scene": "",
   "gain": 0.4677
  },
  {
   "id": "DVI03",
   "ratio": 2.6666666666666665,
   "title": [
    "Enter from the Left",
    "改为左侧入场"
   ],
   "desc": [
    "The man in dark blue walks in from the left and sits at the table. His companion steps closer and leans in to meet his gaze.",
    "深蓝衣男子从左侧快步入画，在树下落座。浅蓝衣男子走近桌边，俯身与他对视。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI03.jpg",
   "file": "media/DVI03.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI03-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 5.83-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a locked wide view of a courtyard under cool daylight. At the right side of a low wooden table under a leafy tree, a man in pale blue robes stands looking toward the empty seat on the left. A man in a dark blue robe walks briskly in from the left across the paving. His hem swings in time with his steps. He turns toward the table and lowers himself onto the seat on its left. As he settles, the waiting man in pale blue leans over the table toward him. Their positions and the entryway, hanging sign, tree and lanterns converge on the exact final view in <Picture 1>.\n\noverall_soundscape:\nFast leather-soled steps on stone that stop at the table, rustling leaves and a quiet courtyard. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 123,
   "people": 2,
   "variation": {
    "base": "X15",
    "cn": "保留树下茶桌的尾帧，改由深蓝衣男子从左边走来坐下，浅蓝衣男子在桌边等他。",
    "en": "The man in dark blue arrives from the left while the other man waits, ending at the same courtyard table.",
    "dimension": "action",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.6406
  },
  {
   "id": "DVA06",
   "ratio": 1.826086956521739,
   "title": [
    "Switch to Plucked Strings",
    "换拨弦配乐"
   ],
   "desc": [
    "A man with a bow and a woman in blue look up at the battlements as the camera slips past the tall grass.",
    "镜头穿过高草，背弓男子和蓝衣女子抬头望向城墙。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA06.jpg",
   "file": "media/DVA06.mp4",
   "family": "RA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVA06-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVA06-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 3.8,
     "wave": [
      45,
      61,
      62,
      59,
      66,
      74,
      55,
      53,
      49,
      94,
      100,
      92,
      81,
      80,
      77,
      66,
      63,
      49,
      67,
      63,
      60,
      55,
      80,
      77,
      60,
      52,
      47,
      69,
      69,
      62,
      65,
      73,
      74,
      54,
      54,
      45,
      82,
      91,
      84,
      79,
      74,
      74,
      65,
      62,
      53,
      68,
      59,
      53,
      53,
      45,
      67,
      48,
      45,
      34,
      78,
      95,
      87,
      82,
      78,
      76,
      67,
      59,
      55,
      57,
      65,
      49,
      53,
      48,
      73,
      66,
      60,
      55
     ],
     "kind": "audio",
     "src": "inputs/DVA06-a1.wav",
     "role": "music",
     "gain": 0.6026
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is man in a black vest over a light grey patterned robe, with appearance guided by <Picture 1>.\n<Subject 2> is woman in a light blue embroidered dress, with appearance guided by <Picture 2>.\n<Audio 1> is the synchronized music layer from the target shot.\n\nsummary:\n[reference generation + audio reuse] A cinematic, eye-level medium shot captures <Subject 1> and <Subject 2> standing outside a stone fortress wall under an overcast sky. The camera slowly tracks to the right, revealing a stone statue and a traditional building in the background while <Audio 1> plays.\n\nretention_analysis:\n<Subject 1>: fully_preserved - use the referenced appearance in the target scene.\n<Subject 2>: fully_preserved - use the referenced appearance in the target scene.\n<Audio 1>: partially_copy - copy this layer at its original time in the target mix.\n\ndetailed_description:\nThe target video is a cinematic, eye-level medium shot with a cool, dark-blue color palette and a tense, dramatic atmosphere.\n[Shot 1] The scene opens on <Subject 1> and <Subject 2> standing outside a tall, crenellated gray stone wall under an overcast, dark gray sky. <Subject 1>, a young man with long black hair tied in a high ponytail, wears a gray long-sleeved garment under a black vest with intricate silver-white patterns on the shoulders, a dark brown leather chest strap, a wide black belt, and a dark bow strapped to his back. He stands in left profile, looking slightly upward with a serious, calm expression. To his right and slightly further back, <Subject 2>, a young woman with long black hair in a half-updo with dark ornaments and dangling silver-blue earrings, wears a light blue outer robe with subtle patterns over a white inner layer, tied at the waist with a patterned light blue and white sash. She also faces left, looking upward with a calm expression and slightly parted lips. The camera slowly tracks to the right, causing dry, tall grass in the foreground to pass across the frame from right to left. As the camera moves, the foreground grass clears from the left, revealing a large, dark stone statue of a mythical creature resting on the ground to the left of <Subject 1>, with a small yellow-and-red cylindrical object visible at the bottom left edge. A multi-tiered traditional building featuring curved blue-tiled roofs rises on the far right. Throughout the shot, <Subject 1> and <Subject 2> turn their heads slightly toward their left as they continue gazing upward, while a gentle breeze stirs the foreground grass and the loose strands of their hair. <Audio 1> plays continuously, featuring a bright, quick plucked-string tune with a lilting rhythm and a pulsing bass line, accompanied by the faint, continuous sound of blowing wind.\n\noverall_soundscape:\nThe faint, continuous sound of blowing wind is audible throughout the video, accompanying the plucked-string score.\n\nnon_diegetic_music:\n<Audio 1> is directly reused as the complete audience-only score, consisting of a bright, quick plucked-string tune with a lilting rhythm and a pulsing bass line.",
   "lines": [],
   "order": 125,
   "people": 2,
   "variation": {
    "base": "E5-03",
    "cn": "保留两张人像和城墙边的运镜，把管弦乐换成轻快的拨弦旋律。",
    "en": "Keep the two portraits and the tracking shot by the wall. Change the score from orchestral music to a lilting plucked melody.",
    "dimension": "score",
    "changedRefs": [
     2
    ]
   },
   "scene": "",
   "gain": 0.4732
  },
  {
   "id": "DVI09b",
   "ratio": 2.1052631578947367,
   "title": [
    "New Departure Dialogue",
    "换成出发前的问答"
   ],
   "desc": [
    "The driver asks if his passenger is ready for a ride. The engine turns over, and the passenger grins and calls out, “Let’s hit the road!”",
    "司机问副驾准备好没有。发动机响起来，副驾笑着回了一句“那就出发吧！”"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI09b.jpg",
   "file": "media/DVI09b.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI09b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVI09b-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man with brushed-back white hair in a pale checked jacket over a pink shirt in <Picture 1>.\n<Subject 2> is the young man with short curls in a navy jacket over a gray T-shirt in <Picture 2>.\n\nsummary:\n[reference generation] <Subject 1> and <Subject 2> listen for an old car to start in a workshop. Their faces and clothing follow <Picture 1> and <Picture 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His face, white hair, plaid jacket and pink shirt follow <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - His facial features, short curls, navy jacket and gray T-shirt follow <Picture 2> throughout the shot.\n\ndetailed_description:\nThe live-action scene has muted workshop colors and bright, diffused daylight from a large garage door.\n[Shot 1] A steady two-shot looks forward from the dashboard of a parked vintage car. On the left <Subject 1> sits behind a thin steering wheel, white hair catching the light from the windshield. The pale checks of his jacket show over the rim. On the right <Subject 2> sits in the passenger seat, short curls silhouetted against the rear window and his navy jacket open over a gray shirt. The two faces are at the same depth and framed from the chest up. A red tool cabinet and a row of hanging work lights are softly visible through the rear glass. The dashboard occupies a slim strip below their chests.\n\nThe cabin is quiet. The white-haired driver glances at the passenger, then down toward the ignition beside the wheel. <Subject 1> (S1) asks in a gravelly, doubtful voice, <d>[English] Ready for a ride?</d> He closes his mouth and turns his wrist just beneath the rim of the wheel. The passenger watches in silence. The starter motor turns over twice with a strained mechanical whir, catches, then drops into a smooth, lower idle. Both men lift their eyes at the change in sound. The passenger’s shoulders relax and a surprised smile appears. <Subject 2> (S2) answers in a bright, clear voice, <d>[English] Let's hit the road!</d> He opens his mouth broadly on the stressed words. The driver listens, his lips closed.\n\nThe passenger finishes speaking with more than a second left in the shot. The driver smiles back and lets his hand rest on the wheel. The idle continues at an even pitch. A slight vibration in the narrow strip of dashboard catches the light, while the camera stays steady on the two relieved faces.\n\noverall_soundscape:\nA close, enclosed car interior mutes the distant workshop ambience. Engine sound is heard through the dashboard.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Ready for a ride?",
    "Let's hit the road!"
   ],
   "order": 126,
   "people": 2,
   "variation": {
    "base": "C11b",
    "cn": "保留两张人物图、点火过程和先后顺序，司机改问能否上路，乘客听见引擎后答应出发。",
    "en": "With the same portraits and engine start, the driver asks about going for a ride and the passenger agrees.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3126
  },
  {
   "id": "DVA10",
   "ratio": 2.4,
   "title": [
    "English to Mandarin",
    "英语改为普通话"
   ],
   "desc": [
    "Over a jigsaw puzzle, the woman asks in Mandarin if a piece is missing. The man tells her to look under her arm, and she looks down with a grin.",
    "女子转头问“少了一块？”年轻人低头答“在你胳膊底下。”她望向拼图，笑了起来。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA10.jpg",
   "file": "media/DVA10.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady eye-level two-shot frames a middle-aged woman (S1) with silver-streaked hair and a blue sweater on the left and a young adult man (S2) with dark curls and a maroon shirt on the right. They lean over a nearly finished landscape puzzle visible at the bottom of the frame. A brass reading lamp gives the room a warm glow.\n\nThe woman turns slightly toward him and asks in an amused Mandarin voice, <d>[Chinese] 少了一块？</d> She closes her lips and raises an eyebrow. After a clear pause, he glances down to his right and replies in a softer male Mandarin voice, <d>[Chinese] 在你胳膊底下。</d> He closes his mouth. She looks down, lifts her elbow and grins. Both faces stay visible and only the current speaker moves their lips.\n\noverall_soundscape:\nQuiet living-room ambience, clear alternating voices and a soft fabric brush when the elbow lifts.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "少了一块？",
    "在你胳膊底下。"
   ],
   "order": 127,
   "people": 2,
   "variation": {
    "base": "W04",
    "cn": "同一段拼图戏和说话顺序，英语换成普通话。",
    "en": "Keep the puzzle scene and turn order. Switch from English to Mandarin.",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3981
  },
  {
   "id": "DVR13",
   "ratio": 2.0,
   "title": [
    "New Request for Time Off",
    "台词改为请假"
   ],
   "desc": [
    "The woman rests her arm along the sofa and tells the man beside her that she just wants two days off. He listens in silence.",
    "女子把手臂搭在沙发背上，说自己只想放两天假。身旁的男子侧着脸，安静地听着。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR13.jpg",
   "file": "media/DVR13.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR13-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR13-i2.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/DVR13-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR13-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated on a sofa speaking to <Subject 2> beside her in a quiet indoor setting. <Subject 1>'s appearance is referenced from <Picture 1>, <Subject 2>'s appearance is referenced from <Picture 2>, and the single static medium two-shot composition, pacing, and performer actions are referenced from <Video 1>. Her dialogue is presented as on-screen speech.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the woman's facial features, white blazer, black top, earring, ring, and seated posture are consistently maintained across the shot. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained. The task retains the profile orientation. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video uses a realistic live-action style with warm indoor lighting, soft background bokeh, and a static medium two-shot framing.\n[Shot 1] A static medium two-shot reproduces <Video 1>'s composition and pacing: <Subject 1>, the woman in the white blazer over a black top from <Picture 1>, sits on the left side of a beige sofa, her body angled slightly toward the right. Her left arm is extended along the back of the sofa, her hand relaxed and her ring visible, while a dark gray cushion rests beneath the arm. <Subject 2>, whose appearance follows <Picture 2>, sits on the right in profile, facing her, with his head turned toward her, his rimless glasses visible, and his hands out of frame. Behind them, a warm table lamp glows on the left, and a large dark ceramic vessel with an illuminated interior sits between them in the background, its light softly blurred against the quiet domestic setting. The framing is eye-level, with the two heads placed in the upper half of the frame and the sofa occupying the lower half; the woman's white blazer contrasts with the man's striped polo, and the beige sofa connects them across the frame. <Subject 1> (S1) begins with her gaze lowered and her lips closed, then lifts her eyes toward <Subject 2>, her lips parting as she says, <d>[Chinese] 我就是想给自己放两天假而已。</d> The only vocal event is her on-screen line. Her expression shifts subtly as she talks: her brows move slightly, her mouth shapes the words, and her head tilts a small amount. <Subject 2> remains still in profile, listening, his gaze directed toward her and his expression neutral and attentive. No physical interaction occurs between them, and neither performer changes seat position. The background remains unchanged. The camera holds steady throughout, with no movement, keeping both subjects in the same medium two-shot composition from start to finish; the reference video's single-shot rhythm is preserved, with the speaking action occupying the full duration and no cut, shot-size change, or camera repositioning.\n\noverall_soundscape:\nA quiet indoor room with a very low noise floor and minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我就是想给自己放两天假而已。"
   ],
   "order": 128,
   "people": 2,
   "variation": {
    "base": "B143",
    "cn": "保留沙发上的两人和听说分工，女方改口说想给自己放两天假。",
    "en": "The same woman on the sofa now says she wants two days off. The man beside her still listens in silence.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3428
  },
  {
   "id": "DVR07",
   "ratio": 1.826086956521739,
   "title": [
    "Greenhouse Setting",
    "换成温室"
   ],
   "desc": [
    "Beneath the glass roof, a young man turns a paper plan toward his colleague. She folds her arms as he lowers it.",
    "玻璃温室里，年轻人把纸质图纸转向同事。她低头看着图纸，在他放下纸张时拢起双臂。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR07.jpg",
   "file": "media/DVR07.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR07-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR07-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat. Transfer the movement, gaze and expression of the performer on the left in <Video 1> to this person.\n<Subject 2> is a young man with tawny hair, rolled white sleeves and a rust-colored apron. Transfer the movement, gaze and expression of the performer on the right in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A boatbuilder shows his colleague a large paper plan. Text specifies the new cast. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the left in <Video 1>. Give the new character the appearance described in the prompt.\n<Subject 2> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the right in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nA fixed waist-up two-shot in a glass greenhouse on the coast. Diffuse daylight comes through the panes onto rows of broad green leaves and hanging terracotta pots. Slender white metal arches span the roof.\n[Shot 1] <Subject 1>, a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat, is on the left. <Subject 2>, a young man with tawny hair, rolled white sleeves and a rust-colored apron, is on the right. Both are seated with their eyes lowered. The man reaches to his right, lifting a broad sheet of cream drawing paper into view around 00:01.100. He turns the curved sheet toward his colleague. She looks down, bringing both forearms together in front of her chest while he lowers the sheet below the frame. The paper crackles as it bends. Both hold their attention on the plan in silence. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA gull calls far outside. The foreground sound is stiff paper unfolding, followed by a soft brush of sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 129,
   "people": 2,
   "variation": {
    "base": "Y06",
    "cn": "船厂里的图纸改在临海玻璃温室中展开，保留两人的外观、动作与翻纸声。",
    "en": "The same pair examine a plan in a seaside greenhouse, keeping the paper movements and rustling sounds.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 3.2359
  },
  {
   "id": "DVR17",
   "ratio": 2.142857142857143,
   "title": [
    "Recast the Speaker",
    "更换说话人"
   ],
   "desc": [
    "A woman with short silver hair and a teal blazer gives the same words of encouragement in Mandarin. She nods and ends with a small smile.",
    "银色短发、身穿青绿西装的女士用普通话说出同一句鼓励。她轻轻点头，说完后露出微笑。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR17.jpg",
   "file": "media/DVR17.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR17-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR17-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older woman with cropped silver hair wearing a dark teal blazer. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the bright interior with white columns and a light blue partition, <Subject 1> offers encouragement and ends with a slight smile. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the bright interior with white columns and a light blue partition.\n\ndetailed_description:\nThe lighting is soft, even, and diffused, creating a clean, contemporary visual aesthetic with a cool-toned background contrasting against her warm skin tones, silver hair, and coral lips.\n\n[Shot 1] Following the composition and camera behavior of <Video 1>, an eye-level, static close-up shot frames a woman, <Subject 1> (S1), on the left side of the composition against a softly blurred, brightly lit indoor background featuring white structural columns and a light blue partition with pink shapes on the right. Use the performance timing from <Video 1> for this beat: <Subject 1> offers encouragement and ends with a slight smile. The older woman has short silver hair brushed back from her forehead, coral lipstick and a single small pearl drop on the visible right ear. She wears a dark teal blazer over a cream silk blouse.\n\nAt the start of the clip, her head is tilted slightly downward to the right with her eyes closed and lips softly closed. She swiftly opens her eyes, raises her head slightly, and gazes steadily toward the lower right off-screen space as she begins speaking in Mandarin in a clear, brisk, and encouraging medium-pitched voice: <d>[Chinese] 你有那么多好作品，肯定有的是人抢着要你。</d> While speaking the first clause, her eyebrows lift slightly and her head nods subtly for emphasis, causing the pearl earring to sway gently. After a brief pause between the two clauses, she widens her eyes slightly and delivers the second phrase with an earnest, reassuring inflection. In the out-of-focus background on the far left, a dark silhouette walks past from right to left as she finishes speaking. Following her final word, she closes her mouth into a gentle, slight smile while maintaining her steady gaze toward the right against a quiet indoor room tone.\n\noverall_soundscape:\nQuiet room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你有那么多好作品，肯定有的是人抢着要你。"
   ],
   "order": 130,
   "people": 1,
   "variation": {
    "base": "APP-23-2",
    "cn": "鼓励的话、抬眼和点头动作不变，说话人换成银色短发、穿青绿西服的女士。",
    "en": "A silver-haired woman in a teal blazer gives the same encouragement, raising her eyes and nodding on cue.",
    "dimension": "identity",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.302
  },
  {
   "id": "Q04",
   "ratio": 2.0,
   "title": [
    "Three-Person Scene with Two Speakers",
    "首帧引导三人场景双人发声"
   ],
   "desc": [
    "The woman holds the young man’s wrist and reassures him. The man by the cart says there is nothing wrong with him. She turns and replies, “I know.”",
    "女子握着蓝衣青年的手腕安慰他。车旁的男子插了一句“这小子没病”，她转头答道“我知道”。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/Q04.jpg",
   "file": "media/Q04.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Q04-i1.webp",
     "role": "first"
    },
    {
     "num": 1,
     "seconds": 5.609,
     "wave": [
      85,
      76,
      41,
      79,
      81,
      50,
      82,
      77,
      85,
      78,
      84,
      78,
      57,
      31,
      39,
      58,
      92,
      60,
      35,
      30,
      20,
      15,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      29,
      60,
      78,
      100,
      92,
      71,
      43,
      29,
      30,
      4
     ],
     "kind": "audio",
     "src": "inputs/Q04-a1.wav",
     "role": "speech",
     "speakerSide": "center",
     "gain": 0.4898
    },
    {
     "num": 2,
     "seconds": 5.609,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      9,
      25,
      67,
      82,
      50,
      66,
      75,
      54,
      62,
      65,
      72,
      96,
      68,
      100,
      65,
      44,
      26,
      25,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Q04-a2.wav",
     "role": "speech",
     "speakerSide": "right",
     "gain": 0.4677
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the exact opening frame of [Shot 1] at 0.00 seconds.\n<Subject 1> is the young man at left wearing a blue silk robe with white embroidery and carrying a small painted fan in <Picture 1>.\n<Subject 2> is the young woman in the center wearing a pale green vest over white sleeves, her dark hair in a high bun in <Picture 1>.\n<Subject 3> is the middle-aged man at right with a short mustache, a goatee and a blue-gray robe in <Picture 1>.\n<Audio 1> is the synchronized speech recording for <Subject 2> (S1), a young woman speaking Mandarin twice.\n<Audio 2> is the synchronized speech recording for <Subject 3> (S2), a middle-aged man speaking Mandarin between her lines.\n\nsummary:\n[keyframe completion + audio reuse] For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced. <Subject 2> reassures <Subject 1> and answers <Subject 3>. Preserve the dialogue turns supplied by <Audio 1> and <Audio 2>.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - Reproduce the opening composition, light, clothing and spatial positions at 0.00 seconds.\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hair, clothing and colors shown in <Picture 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep the face, hair, clothing and colors shown in <Picture 1>.\n<Subject 3> (appears in [Shot 1]): fully_preserved - Keep the face, hair, clothing and colors shown in <Picture 1>.\n<Audio 1>: partially_copy - Reuse the speech of <Subject 2> (S1) at the original timing, preserving the recording and its pauses in the final mix.\n<Audio 2>: partially_copy - Reuse the speech of <Subject 3> (S2) at the original timing, preserving the recording and its pauses in the final mix.\n\ndetailed_description:\nThe period street scene is live action with diffuse daylight and a fixed medium framing.\n[Shot 1] Open exactly on <Picture 1>. A wooden lantern hangs overhead. The woven basket and the fabric canopy frame the group. At left <Subject 1> squints in discomfort, holding a painted fan against his blue robe. At center <Subject 2> in the pale green vest holds his wrist between her hands. At right <Subject 3> stands beside the cart and watches.\n\nStarting immediately, <Subject 2> (S1) turns slightly toward the young man and reassures him in the quick feminine Mandarin voice from <Audio 1>, <d>[Chinese] 保准你，你马上就好。</d> Her lips close around 1.5 seconds. <Subject 1> keeps his brows knitted and looks down at the fan. He remains silent throughout. Keep the three faces unobstructed.\n\nAt 3.25 seconds the man by the cart raises his chin. <Subject 3> (S2) remarks in the low, dry voice from <Audio 2>, <d>[Chinese] 这小子没病。</d> His mouth closes by 4.4 seconds. The woman gives him a knowing look. At 4.85 seconds <Subject 2> (S1) answers with the short final phrase of <Audio 1>, <d>[Chinese] 我知道。</d> She looks back at the young man as the man by the cart smiles. Match each speaker’s mouth movements to their own recording and keep the listener’s lips still.\n\noverall_soundscape:\nFaint wind under the canopy and a light rustle of sleeves leave the recorded exchange clear.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "保准你，你马上就好。",
    "这小子没病。",
    "我知道。"
   ],
   "order": 131,
   "people": 3,
   "dialogue": true,
   "scene": "",
   "gain": 0.3758
  },
  {
   "id": "DVA09",
   "ratio": 1.8695652173913044,
   "title": [
    "Marina Background",
    "换成码头背景"
   ],
   "desc": [
    "White sailboats line the harbor behind the convertible. The driver raises his ringed hand as he asks for a show of good faith. His passenger rests a finger against his chin.",
    "敞篷车外停满白色帆船。司机抬起戴戒指的手，请对方拿出点诚意，乘客用手指轻抵下巴。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA09.jpg",
   "file": "media/DVA09.mp4",
   "family": "RVA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVA09-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVA09-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 4.514,
     "wave": [
      15,
      16,
      15,
      27,
      56,
      42,
      77,
      96,
      87,
      99,
      67,
      71,
      43,
      88,
      78,
      64,
      83,
      65,
      22,
      41,
      52,
      61,
      54,
      56,
      33,
      15,
      26,
      57,
      55,
      52,
      47,
      19,
      42,
      62,
      54,
      49,
      37,
      34,
      60,
      77,
      83,
      89,
      68,
      76,
      56,
      70,
      64,
      73,
      65,
      83,
      67,
      49,
      28,
      10,
      63,
      100,
      48,
      37,
      35,
      65,
      74,
      58,
      39,
      22,
      48,
      61,
      66,
      68,
      64,
      43,
      14,
      4
     ],
     "kind": "audio",
     "src": "inputs/DVA09-a1.wav",
     "role": "speech",
     "gain": 5.7544
    },
    {
     "num": 1,
     "still": "inputs/DVA09-v1.jpg",
     "kind": "video",
     "src": "inputs/DVA09-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man whose appearance comes from <Picture 1>—with spiky brown hair, light facial stubble, a brown leather jacket over an unbuttoned brown-and-tan patterned shirt, and a thin silver necklace—and whose driver-seat posture, hand gestures, and dialogue performance come from <Video 1>.\n<Subject 2> is the younger man whose appearance comes from <Picture 2>—with short, layered brown hair and a dark blue collared shirt—and whose over-the-shoulder posture and listening reactions come from <Video 1>.\n<Video 1> is the reference video providing the composition, camera movement, and performance timeline.\n<Audio 1> is the reused speech stem track for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reuse] The target video is a stationary over-the-shoulder medium two-shot following <Video 1> inside a convertible car parked beside a marina, where <Subject 1> speaks to <Subject 2>. <Audio 1> is reused for <Subject 1>'s English dialogue.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - <Subject 1>'s identity, spiky brown hair, stubble, brown leather jacket, patterned shirt, and silver necklace from <Picture 1>, along with his performance from <Video 1>, are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - <Subject 2>'s identity, short layered brown hair, and dark blue collared shirt from <Picture 2>, along with his listening gestures from <Video 1>, are retained.\n<Video 1> (composition, camera movement, and performance timeline): partially_preserved - the stationary over-the-shoulder medium two-shot framing and timing of both men's gestures and expressions are retained. Replace only the landscape beyond the car with a marina full of moored sailboats.\n<Audio 1>: partially_copy - <Audio 1> is copied as the target video's speech layer for Subject 1 while other layers remain separate.\n\ndetailed_description:\nThe target video uses a natural, muted cinematic style with diffused overcast daylight and a shallow depth of field that keeps both men sharp against the softly blurred marina.\n[Shot 1] Following the stationary, over-the-shoulder medium two-shot composition of <Video 1>, two light-skinned men converse inside a stationary convertible car with black leather seats, a black dashboard, and a folded roof mechanism visible at the upper right, parked beside a row of white sailboats with tall masts along a blue harbor. In the left foreground, seen from behind his right shoulder and in right profile, is <Subject 2>, the younger man with short, layered brown hair and a dark blue collared shirt. Facing him in the right midground in the driver's seat is <Subject 1> (S1), the older man with spiky brown hair, light facial stubble, a brown leather jacket over an unbuttoned brown-and-tan patterned shirt, and a thin silver necklace. Guided by <Video 1>, <Subject 1> (S1) rests his left arm along the top of the windshield frame while looking directly at <Subject 2> and begins speaking in a low, slightly raspy, conversational American-accented English voice from <Audio 1>, <d>[English] If I'm gonna do this payment plan thing, I need a show of good faith, you know?</d> As he says \"payment plan thing,\" he raises his right hand into the lower right frame, gesturing with an open palm and spread fingers that reveal a wide silver ring on his middle finger. Concurrently, <Subject 2> raises his right hand to his face, briefly turns his head slightly toward the camera while resting his index finger against his lower lip, and then turns back toward <Subject 1> as his hand slides down to stroke his chin. As <Subject 1> says \"good faith,\" he furrows his brow and emphasizes the words with small beats of his raised right hand; while finishing with \"you know?\", he tilts his head downward, raises his eyebrows high, draws his lips into a tight, knowing smirk, and gives a slight nod and shrug while opening his right palm upward. Faint ambient outdoor noise underlies the clear foreground dialogue from <Audio 1> throughout the clip.\n\noverall_soundscape:\nFaint ambient outdoor roadside air underlies the foreground speech throughout the clip.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "If I'm gonna do this payment plan thing, I need a show of good faith, you know?"
   ],
   "order": 132,
   "people": 2,
   "variation": {
    "base": "EXT-39-2",
    "cn": "保留两张人像、敞篷车内的表演和英语原声，车外从山坡变成游艇码头。",
    "en": "Keep both portraits, the performance in the car and the recorded English line. Replace the hillside with a marina.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 3.8905
  },
  {
   "id": "DVA08",
   "ratio": 1.875,
   "title": [
    "New Reply from the Woman",
    "改女方回答"
   ],
   "desc": [
    "The man explains that he was checking whether she was asleep. She lifts a white bowl and tells him she waited for him to come home for dinner.",
    "男子解释自己只是想看看她睡了没有。她端起白碗，说自己在等他回来吃饭。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA08.jpg",
   "file": "media/DVA08.mp4",
   "family": "Video + voices",
   "seconds": 12.25,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVA08-v1.jpg",
     "kind": "video",
     "src": "inputs/DVA08-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 7.28,
     "wave": [
      78,
      70,
      100,
      77,
      8,
      4,
      13,
      13,
      8,
      4,
      67,
      80,
      91,
      86,
      70,
      68,
      64,
      87,
      80,
      92,
      70,
      85,
      93,
      89,
      78,
      67,
      82,
      41,
      4,
      4,
      15,
      21,
      13,
      5,
      36,
      88,
      89,
      73,
      77,
      88,
      89,
      85,
      90,
      74,
      57,
      78,
      63,
      68,
      81,
      26,
      4,
      4,
      4,
      85,
      93,
      76,
      70,
      68,
      91,
      89,
      75,
      77,
      74,
      96,
      76,
      81,
      73,
      89,
      54,
      80,
      54,
      4
     ],
     "kind": "audio",
     "src": "inputs/DVA08-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.7586
    },
    {
     "num": 2,
     "seconds": 9.04,
     "wave": [
      61,
      88,
      60,
      62,
      69,
      54,
      25,
      4,
      4,
      4,
      39,
      97,
      87,
      100,
      89,
      86,
      68,
      70,
      75,
      66,
      67,
      80,
      68,
      72,
      73,
      88,
      60,
      40,
      37,
      10,
      4,
      11,
      9,
      4,
      4,
      40,
      89,
      93,
      68,
      67,
      79,
      89,
      65,
      87,
      61,
      52,
      67,
      94,
      50,
      33,
      16,
      4,
      19,
      64,
      69,
      57,
      52,
      67,
      74,
      75,
      47,
      86,
      79,
      72,
      65,
      39,
      40,
      76,
      78,
      44,
      41,
      15
     ],
     "kind": "audio",
     "src": "inputs/DVA08-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.2589
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the 30-year-old woman with shoulder-length blonde hair in a neat bun, a soft round face with light freckles, and a white medical scrub top, replacing the young man in the light grey collared work jacket on the left in <Video 1>.\n<Subject 2> is the 55-year-old man with thick grey curly hair, a full beard, a rugged square jaw, and a navy blue casual flannel shirt, replacing the older man in the dark olive-green button-up jacket on the right in <Video 1>.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S2); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The scene depicts a conversation in a traditional courtyard between <Subject 1> and <Subject 2>, where <Subject 2> explains he was checking if the other was sleeping, and <Subject 1> responds that she was waiting for him to come back for dinner.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the blonde woman in white scrubs is fully preserved.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the target appearance of the bearded man in a navy flannel shirt is fully preserved.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure and timing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic cinematic scene with muted, natural lighting in a traditional courtyard.\n[Shot 1] The scene opens in a courtyard with a white tiled wall and a wooden window frame on the right. <Subject 2>, the 55-year-old man with thick grey curly hair, a full beard, and a navy blue flannel shirt, stands on the right side of the frame, facing left. <Subject 1>, the 30-year-old woman with blonde hair in a neat bun and a white medical scrub top, stands on the left, facing right. <Subject 2> (S1), using the voice timbre of <Audio 2>, begins speaking, gesturing with his hands as he explains, <d>[Chinese] 不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.</d> From 0.00 to 8.36 seconds. He maintains a conversational posture, looking at <Subject 1>. <Subject 1> listens, her expression neutral. At 9.00 seconds, <Subject 1> (S2), using the voice timbre of <Audio 1>, responds, <d>[Chinese] 我哪睡得着啊，等你回来吃饭呢。</d> From 9.00 to 11.55 seconds. She holds a white bowl in her hands, looking down at it briefly before looking back at <Subject 2>. The video ends at 12.25 seconds with both subjects holding their final positions in the courtyard.\n\noverall_soundscape:\nQuiet outdoor courtyard room tone with minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.",
    "我哪睡得着啊，等你回来吃饭呢。"
   ],
   "order": 133,
   "people": 2,
   "variation": {
    "base": "B503",
    "cn": "同一段表演、两条音色参考和男方台词，只改女方的回答。",
    "en": "Keep the performance, both voice samples and the man’s lines. Change only the woman’s reply.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.4467
  },
  {
   "id": "DVA05b",
   "ratio": 2.0,
   "title": [
    "Exam Room Setting",
    "换成考场"
   ],
   "desc": [
    "A man in a white training jacket looks up from a stack of papers and tells a student when he will mark the exam.",
    "身穿白色练功服的男子从试卷上抬起头，告诉学生自己几点来批改试卷。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA05b.jpg",
   "file": "media/DVA05b.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVA05b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 4.81,
     "wave": [
      46,
      63,
      79,
      65,
      80,
      77,
      56,
      57,
      67,
      60,
      59,
      53,
      49,
      35,
      26,
      22,
      15,
      28,
      52,
      67,
      62,
      45,
      64,
      100,
      62,
      29,
      17,
      15,
      13,
      14,
      13,
      14,
      14,
      14,
      15,
      15,
      14,
      65,
      79,
      72,
      55,
      77,
      70,
      74,
      68,
      48,
      53,
      59,
      39,
      42,
      25,
      13,
      14,
      14,
      13,
      32,
      66,
      68,
      58,
      66,
      47,
      68,
      46,
      26,
      27,
      77,
      54,
      44,
      36,
      24,
      14,
      12
     ],
     "kind": "audio",
     "src": "inputs/DVA05b-a1.wav",
     "role": "speech",
     "gain": 1.2735
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the short-haired man wearing a white martial arts jacket. Use <Picture 1> for the appearance of this person.\n<Audio 1> is the synchronized Mandarin dialogue track for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reuse] An instructor gives his student the schedule for a written exam. <Picture 1> supplies the appearance of <Subject 1>. The dialogue of <Subject 1> (S1) reuses <Audio 1> at its original timing.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: partially_copy - Reuse the complete speech stem at its original time as the dialogue layer for <Subject 1> (S1), preserving the pauses, articulation and delivery.\n\ndetailed_description:\nThe scene uses bright, soft daylight and the clean warm tones of natural wood.\n[Shot 1] A locked eye-level medium close-up shows <Subject 1> from <Picture 1> sitting at a low desk in an exam room. Rows of empty desks and a large green chalkboard blur behind his shoulders. A narrow stack of examination papers is visible at the bottom of the frame. His hands stay below his collar. <Subject 1> (S1) speaks with the recorded male voice copied from <Audio 1>, <d>[Chinese] 现在是四点半。六点四十的时候，我来批改你的试卷。</d> His mouth is already forming the first syllable as the shot opens. His gaze lifts toward the student while he gives the first time. Near 1.7 seconds his lips close and he glances at the papers. Around 2.5 seconds he resumes, lifting his chin slightly. His lips part again at about 3.7 seconds for the last phrase. He closes his mouth by about 4.8 seconds and looks steadily at the student. The room remains hushed.\n\noverall_soundscape:\nFaint indoor ambience beneath the close, unhurried male voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "现在是四点半。六点四十的时候，我来批改你的试卷。"
   ],
   "order": 134,
   "people": 1,
   "variation": {
    "base": "V13b",
    "cn": "保留人物参考和考试对白，背景从练功房移到考场。",
    "en": "Keep the portrait and recorded instructions. Move from the training hall to an exam room.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.9886
  },
  {
   "id": "DVR19",
   "ratio": 2.0,
   "title": [
    "Design Studio Setting",
    "换成设计室"
   ],
   "desc": [
    "Surrounded by sketches and rolls of paper, the presenter lowers her pen to the desk. She looks up as she finishes describing next week’s feature.",
    "周围是彩色手稿和纸卷。主持人把笔落到桌上，介绍下周的专题，讲到末尾时抬眼望向前方。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR19.jpg",
   "file": "media/DVR19.mp4",
   "family": "TV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR19-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR19-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a dark navy and white vertically striped shirt. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In a design studio with a desk and a wall of sketches, <Subject 1> describes the upcoming feature from her office desk. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in a design studio with a desk and a wall of sketches.\n\ndetailed_description:\n[Shot 1] Following the composition and camera behavior of <Video 1>, a static, eye-level medium shot with a shallow depth of field frames an adult woman, <Subject 1> (S1), seated at an office desk in a cool-toned, softly lit indoor setting. Use the performance timing from <Video 1> for this beat: <Subject 1> describes the upcoming feature from her office desk. She has dark, wavy hair tied back with a loose side-swept bang, and wears small hoop earrings, a silver rectangular watch on her right wrist, a silver ring on her right ring finger, a gray lanyard, and a dark blue-and-white vertically striped collared shirt with tied three-quarter sleeves. Behind her, large sheets of paper pinned to a cork wall show loose studies of scarlet poppies and cobalt blue leaves. Rolls of cream drawing paper stand at one side. The sketched shapes stay softly out of focus. In the foreground, a gray printer and two angled white tablet screens sit on the left, while a white tumbler with a clear lid and a green-labeled bottle with a red cap rest on the right.\n\nAt the start of the clip, the woman has her eyes closed and her head tilted slightly back and to her right, holding a white pen in her raised right hand with her index finger resting against her lower lip. She opens her eyes, lowers her head and right hand toward the desk surface, and gazes downward while beginning to speak in clear, measured Mandarin with a calm, professional tone, saying, <d>[Chinese] 还有我们的专题，</d> She pauses briefly while looking down at the desk and moving her right hand slightly, then continues at a steady pace, <d>[Chinese] 下个礼拜的专题呢是《青美气报》的五周年追踪报道。</d> As she finishes the sentence, she raises her head and eyes to look directly forward, straightening her posture slightly before her lips part softly as the clip ends. Throughout the scene, a subtle, low-volume ambient room tone underlies her close-mic'd voice.\n\noverall_soundscape:\nLow indoor room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "还有我们的专题，",
    "下个礼拜的专题呢是《青美气报》的五周年追踪报道。"
   ],
   "order": 135,
   "people": 1,
   "variation": {
    "base": "APP-23-3",
    "cn": "主持人的运笔、抬头和台词不变，办公室背景换成画满彩色手稿的设计工作室。",
    "en": "The presenter writes, looks up and delivers the same lines in a design studio filled with color sketches.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.2089
  },
  {
   "id": "DVR03",
   "ratio": 1.7916666666666667,
   "title": [
    "New Portrait in Plaid",
    "换格纹外套人像"
   ],
   "desc": [
    "A woman in a plaid jacket stands beside a paper star. She glances up toward the street as a bell rings, then lowers her eyes again.",
    "格纹外套的女子站在纸星旁。铃声响起，她抬眼望向街边，又低下头。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR03.jpg",
   "file": "media/DVR03.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR03-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR03-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a young woman with dark hair tied back, two loose strands by her cheeks and a brown plaid jacket with a yellow hood over a gray striped turtleneck from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A passerby glances up beside a glowing paper star. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nA golden paper star fills the left side of the shop window. Vertical wood trim, reflected street lights and soft golden points of light surround the figure slightly right of center. The view is chest-up and nearly stationary.\n[Shot 1] <Subject 1>, a young woman with dark hair tied back, two loose strands by her cheeks and a brown plaid jacket with a yellow hood over a gray striped turtleneck, is in the center. Her eyes drift down and her chin follows a little. At about 00:02.300 a small bell sounds from the entrance, and she looks up toward the street at frame left. Her shoulders stay relaxed. She holds this sidelong look briefly and turns her gaze down again. The jacket and hair follow the small shift of her body near the end. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nDistant traffic on a cold street and one light shop-door bell. No conversation.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 136,
   "people": 1,
   "variation": {
    "base": "Y08",
    "cn": "橱窗纸星、铃声和抬眼时机不变，人物参考换成扎发、穿格纹外套的女子。",
    "en": "A passerby with tied-back hair and a plaid jacket looks up beside the same paper star as the bell rings.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "original",
   "gain": 1.0351
  },
  {
   "id": "DVR11",
   "ratio": 2.0,
   "title": [
    "Replace the Left Portrait",
    "更换左侧人像"
   ],
   "desc": [
    "A visitor in blue overalls watches the bookseller lift a ledger from its case. They look up from the blue cover and meet each other’s gaze.",
    "穿浅蓝背带裤的女子看着掌柜从皮箱取出账本。两人从蓝色封面上抬起眼，目光相遇。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR11.jpg",
   "file": "media/DVR11.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR11-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR11-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR11-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR11-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with a high dark ponytail, fine blue ribbons in her hair and pale blue denim overalls over a white crewneck shirt in <Picture 1>. Her gaze follows the performer on the left of <Video 1>.\n<Subject 2> is the older man with wire-rim glasses low on his nose, a dark cloth cap, a mustache and a textured gray vest in <Picture 2>. His hands follow the performer on the right of <Video 1>.\n<Video 1> is the silent reference for the shot framing, camera movement and timing of the performance.\n\nsummary:\n[reference generation] <Subject 2> lifts a blue ledger from a case and shows it to <Subject 1> in an old bookshop. The lifting motion and change of gaze come from <Video 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain her face, high ponytail, blue ribbons, pale denim straps and white shirt as she watches the book.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Retain his glasses, cap, facial hair and gray vest as he lifts and presents the ledger.\n<Video 1> (single-shot framing and performance timing): fully_preserved - follow its camera path and action sequence throughout the shot. Cast and surroundings are defined independently.\n\ndetailed_description:\nThe shop is lined with shelves of clothbound books. A high window catches the brass corners of an open leather case on the counter.\n[Shot 1] Use the gentle lateral drift and waist-up framing of <Video 1>. <Subject 1> from <Picture 1> stands on the left, her hand resting against the open case. <Subject 2> from <Picture 2> stands close on the right, looking down through his glasses. In the first second he draws a thick blue clothbound ledger vertically from the case. The spine scrapes softly against the leather. He catches the cover in his other palm near 00:01.100 with a distinct, muted slap. He rotates the book so the broad blue cover faces the woman, lowers it to chest height and steadies it between them. Her eyes travel up from the book to his face as he turns toward her. Hold the glance, with the book still in his hands, to the end of the 4.46-second shot.\n\noverall_soundscape:\nA light leather creak, the scrape of a binding and one soft slap as the book meets the palm. Quiet room tone continues without speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 137,
   "people": 2,
   "variation": {
    "base": "R06",
    "cn": "右侧掌柜和抽书动作不变，左侧人像换成扎高马尾、穿浅蓝背带裤的女子。",
    "en": "A new visitor in pale blue overalls watches the same bookseller lift the ledger from its case.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "new",
   "gain": 1.122
  },
  {
   "id": "DVI25",
   "ratio": 2.4,
   "title": [
    "Report the Bird Count",
    "台词改为报告数量"
   ],
   "desc": [
    "From a lakeside hide, the photographer listens to the geese and quietly reports his count.",
    "湖边的观鸟屋里，摄影师听见雁鸣，轻声说自己数到了五十多只。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI25.jpg",
   "file": "media/DVI25.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] In a static medium close-up inside a wooden bird hide, a Black male wildlife photographer (S1) in a khaki field jacket faces slightly left of the lens. He wears a pair of binoculars on a neck strap. Through a narrow window behind him, a lake glows in the last light of the day.\n\nHe listens to a distant flock of geese, raises his eyebrows and says softly in a clear, resonant American English voice, <d>[English] I counted more than fifty.</d> His lips meet distinctly at the start of the word more. He pauses with his mouth closed and looks toward the lake.\n\noverall_soundscape:\nA few distant goose calls at the beginning fade into quiet wind in the reeds.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "I counted more than fifty."
   ],
   "order": 138,
   "people": 1,
   "variation": {
    "base": "U02a",
    "cn": "保留湖边观鸟屋、雁鸣和摄影师的视线，台词改为报告雁群数量。",
    "en": "The photographer reports the flock size in the same hide, with the same goose calls and glance toward the lake.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.4266
  },
  {
   "id": "DVI17",
   "ratio": 2.1904761904761907,
   "title": [
    "Ask About Offside",
    "改问是否越位"
   ],
   "desc": [
    "The man in green asks if the player was offside. The woman shouts that the goal stands as the crowd starts to cheer.",
    "绿衣男球迷问这球是否越位。旁边的女球迷喊出“没有，进球有效”，看台随即响起欢呼。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI17.jpg",
   "file": "media/DVI17.mp4",
   "family": "T2VA",
   "seconds": 5.875,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady shoulder-level two-shot frames two adult football fans in a stadium. A bearded man (S1) in a green jersey on the left looks at a woman (S2) wearing a striped scarf on the right. Stadium lights illuminate both faces, with rows of supporters softly out of focus behind them.\n\nThe man asks in a low, anxious British English voice, <d>[English] Was he offside?</d> He closes his lips. The woman glances up at the field, turns to him and shouts in a bright British English voice, <d>[English] No! The goal stands!</d> Both look toward the pitch as the stadium erupts in cheers.\n\noverall_soundscape:\nA low crowd murmur gives way to a roar of excitement and scattered applause at the end.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Was he offside?",
    "No! The goal stands!"
   ],
   "order": 139,
   "people": 2,
   "variation": {
    "base": "T09",
    "cn": "保留球场、两位球迷的站位和欢呼声，问答改成这粒进球有没有越位。",
    "en": "The same two fans ask and answer a question about offside before the crowd cheers.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.7674
  },
  {
   "id": "Q10",
   "ratio": 2.0,
   "title": [
    "Motion Transfer with Three Audio Tracks",
    "动作迁移与三轨音频控制"
   ],
   "desc": [
    "In the back seat of a moving car, a woman offers the man beside her some cash. He looks down, then turns to ask why.",
    "行驶的轿车后座上，女子递出一叠钱。身旁的男子低头看了看，转身问她为什么。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/Q10.jpg",
   "file": "media/Q10.mp4",
   "family": "RVA2VA",
   "seconds": 9.417,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/Q10-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/Q10-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 9.053,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      67,
      80,
      75,
      79,
      74,
      57,
      88,
      71,
      73,
      19,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      21,
      97,
      87,
      65,
      43,
      97,
      54,
      77,
      76,
      55,
      27,
      74,
      99,
      100
     ],
     "kind": "audio",
     "src": "inputs/Q10-a1.wav",
     "role": "speech",
     "speakerSide": "right",
     "gain": 0.6683
    },
    {
     "num": 2,
     "seconds": 9.053,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      6,
      92,
      100,
      41,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/Q10-a2.wav",
     "role": "speech",
     "speakerSide": "left",
     "gain": 1.1482
    },
    {
     "num": 3,
     "seconds": 9.053,
     "wave": [
      93,
      98,
      95,
      98,
      90,
      92,
      85,
      87,
      89,
      93,
      87,
      90,
      91,
      94,
      90,
      88,
      90,
      87,
      88,
      87,
      89,
      85,
      89,
      85,
      84,
      81,
      83,
      91,
      88,
      84,
      85,
      90,
      98,
      95,
      94,
      93,
      99,
      97,
      96,
      93,
      94,
      95,
      96,
      95,
      93,
      97,
      100,
      91,
      73,
      72,
      75,
      79,
      80,
      81,
      81,
      80,
      80,
      77,
      76,
      71,
      67,
      74,
      76,
      68,
      76,
      78,
      75,
      79,
      67,
      75,
      67,
      54
     ],
     "kind": "audio",
     "src": "inputs/Q10-a3.wav",
     "role": "sfx",
     "gain": 1.0
    },
    {
     "num": 1,
     "still": "inputs/Q10-v1.jpg",
     "kind": "video",
     "src": "inputs/Q10-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with a backward black cap, side-parted brown hair, a white T-shirt and sunglasses hooked in his collar in <Picture 1>. Follow the left performer in <Video 1> for movement and expression.\n<Subject 2> is the young woman with a high ponytail and a purple zip jacket over a bright yellow shirt in <Picture 2>. Follow the right performer in <Video 1> for movement and expression.\n<Video 1> is the silent performance reference for both roles, the framing and the camera movement. It also supplies the setting.\n<Audio 1> is the synchronized speech recording for <Subject 2> (S1), a young female Mandarin voice in two turns.\n<Audio 2> is the synchronized speech recording for <Subject 1> (S2), a brief male Mandarin response.\n<Audio 3> is the synchronized sound-effects and ambience track, the low continuous rumble of a moving car and faint rustling.\n\nsummary:\n[reference generation + audio reuse] The two passengers on the rear seat exchange a few words about money. <Picture 1> and <Picture 2> supply the new cast, <Video 1> supplies the car and movements, and <Audio 1>, <Audio 2> and <Audio 3> supply their speech and road noise.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hair, clothing and colors shown in <Picture 1>. Apply the left performer’s timing, gaze and gestures.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep the face, hair, clothing and colors shown in <Picture 2>. Apply the right performer’s timing, gaze and gestures.\n<Video 1> (scene, camera and performance): fully_preserved - Retain the original setting, layout, camera movement, lighting and action timeline.\n<Audio 1>: partially_copy - Reuse the speech of <Subject 2> (S1) at the original timing, preserving the recording and its pauses in the final mix.\n<Audio 2>: partially_copy - Reuse the speech of <Subject 1> (S2) at the original timing, preserving the recording and its pauses in the final mix.\n<Audio 3>: partially_copy - Reuse the environmental sounds at the original timing, preserving the recording and its pauses in the final mix.\n\ndetailed_description:\nAn eye-level live-action two-shot holds the dark back seat under pale light from the rear window.\n[Shot 1] Preserve the curved side pillars, broad window, green roadside trees and black upholstery of <Video 1>. On the left <Subject 1> wears his black cap backward, his sunglasses hanging from the collar of his white shirt. On the right <Subject 2> wears a purple jacket over yellow and has her hair swept high in a ponytail. The camera stays steady. The man looks ahead. She looks down, briefly raises her near hand at the lower edge and turns toward him.\n\nAt about 2.95 seconds <Subject 2> (S1) offers the money with a small downward gesture toward his lap, following the young female Mandarin voice from <Audio 1>, <d>[Chinese] 这些钱你拿着。</d> She closes her lips and waits. He looks down and slowly turns to the right, following the left performer’s change of gaze. At 6.05 seconds <Subject 1> (S2) gives a short, questioning reply from <Audio 2>, <d>[Chinese] 干嘛？</d> His lips close and his eyebrows remain lifted.\n\nAt 7.4 seconds <Subject 2> (S1) resumes in the voice from <Audio 1>, <d>[Chinese] 银行卡在我这儿呢，没钱<cutoff></d> The final word ends abruptly with the supplied recording. He lowers his eyes. Each face follows its own voice track, including the quiet pause between turns. The low rumble of <Audio 3> continues under the conversation.\n\noverall_soundscape:\nReuse the passing road noise, subdued engine rumble and soft clothing movement in <Audio 3> at their original timing.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这些钱你拿着。",
    "干嘛？",
    "银行卡在我这儿呢，没钱"
   ],
   "order": 140,
   "people": 2,
   "dialogue": true,
   "scene": "original",
   "gain": 0.7328
  },
  {
   "id": "DVA01b",
   "ratio": 2.0416666666666665,
   "title": [
    "Use the Official’s Voice",
    "换成官员音色"
   ],
   "desc": [
    "The potter judges the blue glaze and tells his apprentice when to open the kiln.",
    "陶匠端详碗上的蓝釉，叮嘱学徒等火退了再开窑。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA01b.jpg",
   "file": "media/DVA01b.mp4",
   "family": "RA2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVA01b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 3.16,
     "wave": [
      32,
      79,
      95,
      90,
      66,
      100,
      95,
      89,
      31,
      72,
      93,
      77,
      61,
      85,
      77,
      39,
      45,
      69,
      71,
      71,
      49,
      63,
      78,
      84,
      88,
      58,
      64,
      65,
      79,
      80,
      84,
      84,
      77,
      71,
      62,
      46,
      25,
      18,
      5,
      4,
      48,
      85,
      84,
      71,
      46,
      53,
      50,
      18,
      31,
      49,
      90,
      73,
      67,
      62,
      56,
      65,
      70,
      69,
      78,
      45,
      30,
      25,
      26,
      29,
      34,
      49,
      55,
      40,
      36,
      63,
      31,
      16
     ],
     "kind": "audio",
     "src": "inputs/DVA01b-a1.wav",
     "role": "voice",
     "gain": 1.3646
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man in a high-collared black tunic with a shaved forehead, a fine moustache and a small goatee. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] A potter studies a blue-glazed bowl and gives an instruction about the kiln. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nThe warm glow of a kiln meets soft blue daylight in a live-action period setting.\n[Shot 1] A steady chest-up shot frames <Subject 1> from <Picture 1> nearly front-on in a ceramics workshop. An orange kiln opening glows over his left shoulder. Rows of pale bisque jars fall out of focus behind him. The rim of a cobalt bowl is visible at the bottom of the frame, well below his chin. He examines the glaze in silence, then raises his eyes toward an apprentice just beside the lens. From about 1.0 to 3.2 seconds, <Subject 1> (S1) says in the low, resonant male timbre referenced from <Audio 1>, <d>[Chinese] 这次的蓝，比上回深。</d> He closes his lips, weighs the color for a moment and gives a small nod. From about 4.3 to 6.9 seconds, <Subject 1> (S1) continues in the same measured voice, <d>[Chinese] 等火退了，再开窑。</d> His mouth opens clearly on the stressed words and closes at the end. The camera holds on his satisfied expression. A soft fire crackle remains behind his voice.\n\noverall_soundscape:\nA low fire crackles softly in the workshop.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这次的蓝，比上回深。",
    "等火退了，再开窑。"
   ],
   "order": 141,
   "people": 1,
   "variation": {
    "base": "V01b",
    "cn": "人像、提示词、台词不变，陶匠改用粮仓官员的音色参考。",
    "en": "Same portrait and script. The potter uses the voice sample from the granary scene.",
    "dimension": "voice",
    "changedRefs": [
     1
    ]
   },
   "scene": "",
   "gain": 0.4315
  },
  {
   "id": "DVA02b",
   "ratio": 2.125,
   "title": [
    "Use the Potter’s Voice",
    "换成陶匠音色"
   ],
   "desc": [
    "The official calls for an attendant and orders the granary opened.",
    "老官员叫来侍从，吩咐开仓放粮。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA02b.jpg",
   "file": "media/DVA02b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVA02b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 2.02,
     "wave": [
      4,
      4,
      6,
      52,
      100,
      92,
      87,
      71,
      40,
      39,
      61,
      70,
      57,
      38,
      41,
      46,
      71,
      84,
      47,
      37,
      44,
      57,
      50,
      36,
      27,
      27,
      27,
      25,
      16,
      10,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      12,
      55,
      79,
      94,
      67,
      59,
      74,
      66,
      68,
      43,
      39,
      44,
      70,
      68,
      49,
      44,
      39,
      35,
      33,
      31,
      27,
      32,
      28,
      19,
      11,
      5
     ],
     "kind": "audio",
     "src": "inputs/DVA02b-a1.wav",
     "role": "voice",
     "gain": 1.0715
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly official with gray hair, a dark ceremonial crown and a richly patterned black robe. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] An elderly official orders the granaries opened. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nClear daylight strikes rows of golden grain sacks in the open doors of a timber granary.\n[Shot 1] An eye-level chest-up shot centers <Subject 1> from <Picture 1>. His hands are clasped inside the patterned sleeves at chest height. The sacks and a red timber doorway remain softly focused behind him. He lifts his head and fixes his eyes on an unseen attendant beside the camera. At about 0.6 seconds, <Subject 1> (S1) calls in the mature, resonant male voice timbre referenced from <Audio 1>, <d>[Chinese] 来人！</d> He presses his lips together as his hands lower slightly. From about 1.9 to 4.8 seconds, <Subject 1> (S1) delivers the order in the same strong voice, <d>[Chinese] 开仓放粮，今天就办！</d> His mouth opens widely on the command, then closes after the final syllable. The camera remains still as he holds a resolute expression. A faint breeze stirs the edges of his sleeves.\n\noverall_soundscape:\nA soft outdoor breeze and a faint rustle from the sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "来人！",
    "开仓放粮，今天就办！"
   ],
   "order": 142,
   "people": 1,
   "variation": {
    "base": "V08b",
    "cn": "人像、提示词、台词不变，粮仓官员改用陶匠的音色参考。",
    "en": "Same portrait and script. The official uses the voice sample from the pottery scene.",
    "dimension": "voice",
    "changedRefs": [
     1
    ]
   },
   "scene": "",
   "gain": 0.302
  },
  {
   "id": "DVR01",
   "ratio": 2.625,
   "title": [
    "Recast the Caller",
    "更换接电话的人"
   ],
   "desc": [
    "A young man in an orange work jacket calls his father under the streetlights. He glances down as he lowers the phone.",
    "橙色工装青年在街灯下给父亲打电话。放下手机时，他短暂垂眼。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR01.jpg",
   "file": "media/DVR01.mp4",
   "family": "TV2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR01-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR01-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a young man with short dark curls, thick eyebrows and a bright orange work jacket with a wide black corduroy collar. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A man reassures his father on the phone before hanging up. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nLow-angle medium close-up in the night street. Preserve the amber leaves at left, lamp at right, tall building and narrow vertical strip of pink neon.\n[Shot 1] <Subject 1>, a young man with short dark curls, thick eyebrows and a bright orange work jacket with a wide black corduroy collar, is in the center. He holds a phone to his ear and looks up the street. Starting near 00:00.400 <Subject 1> (S1) speaks in a low, slightly breathless male voice, <d>[Chinese] 爸，您先去睡吧，我已经到楼下了，马上就到家。</d> His lips and jaw follow each syllable, closing near 00:04.600. He listens for a moment with a serious expression. Around 00:06.300 he lowers the phone and briefly looks down. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nOne clear nearby male voice against quiet city traffic. A soft rustle at the collar as the phone comes down. The caller at the other end is inaudible.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "爸，您先去睡吧，我已经到楼下了，马上就到家。"
   ],
   "order": 143,
   "people": 1,
   "variation": {
    "base": "Y22",
    "cn": "街景、电话动作和台词不变，接电话的男子换成卷发、穿橙色工装的青年。",
    "en": "A young man in an orange work jacket makes the same call on the same street, keeping the words and gestures.",
    "dimension": "identity",
    "changedRefs": []
   },
   "scene": "original",
   "gain": 0.2786
  },
  {
   "id": "DVR09",
   "ratio": 2.736842105263158,
   "title": [
    "Replace the Foreground Speaker",
    "更换前景说话人"
   ],
   "desc": [
    "A dark-haired man in a gray coat turns to report a signal. His colleague in glasses watches from behind him.",
    "灰外套短发男子转头报告发现了信号，戴眼镜的同事在右后方望着他。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR09.jpg",
   "file": "media/DVR09.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR09-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR09-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR09-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR09-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a clean-shaven middle-aged man with short dark hair combed to one side and a gray wool coat buttoned to the collar from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a woman with dark hair tied back, dark-rimmed glasses and a gray jacket from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A watch officer turns and reports a sighting. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nA night watch on the bridge of a rescue vessel. Blue light reflects off the windows, with distant harbor lights beyond. The man in the foreground fills most of the frame. His colleague stays behind him at far right, slightly out of focus.\n[Shot 1] <Subject 1>, a clean-shaven middle-aged man with short dark hair combed to one side and a gray wool coat buttoned to the collar, is on the left. <Subject 2>, a woman with dark hair tied back, dark-rimmed glasses and a gray jacket, is on the right. He turns from screen right to look past the left side of the camera in the first second. As the camera pushes in, his eyes narrow and his brow tightens. The woman looks on silently. At 00:03.700 <Subject 1> (S1) reports in a firm low male voice, <d>[Chinese] 我看见信号了。</d> His mouth opens clearly on the words and closes around 00:05.500 as he holds his gaze. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA low steady vibration of a boat engine beneath the single close male line. A faint wash of water outside.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我看见信号了。"
   ],
   "order": 144,
   "people": 2,
   "variation": {
    "base": "Y23",
    "cn": "右后方的同事、船舱和台词不变，前景说话人换成短黑发、穿灰色外套的男子。",
    "en": "A dark-haired man in a gray coat delivers the same line beside the same colleague on the bridge.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "new",
   "gain": 0.3631
  },
  {
   "id": "DVI13",
   "ratio": 1.826086956521739,
   "title": [
    "New Jellyfish Dialogue",
    "改写女孩台词"
   ],
   "desc": [
    "The girl follows the jellyfish as it rises. She calls to her mother and compares it to a little umbrella.",
    "女孩抬眼看着水母往上游，喊妈妈来看这把水中的小伞。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI13.jpg",
   "file": "media/DVI13.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI13-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the girl with dark bangs, a small flower hair clip and a burgundy top with a ruffled collar in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> watches a luminous jellyfish drift upward in a public aquarium. <Picture 1> defines the girl’s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Her facial features, bangs, pale flower clip and ruffled burgundy neckline follow <Picture 1> throughout the shot.\n\ndetailed_description:\nThis is a realistic aquarium portrait with soft cyan light on the glass and a warmer reflected light on the girl’s skin.\n[Shot 1] A close shot from the visitor side of a large curved tank places <Subject 1> on the left in a clear three-quarter view. The small flower clip from <Picture 1> sits above her ear, and the burgundy collar with its pale ruffle is visible below her chin. On the right a translucent white jellyfish floats against deep cobalt water. Its bell is about the size of her cheek in the frame. Fine strands trail below it. A few tiny bubbles rise along the far edge of the tank. The lens looks along the tank wall so the girl’s face and the jellyfish are visible beside each other.\n\nThe jellyfish contracts once and rises slowly into a shaft of brighter blue light. The thin rim of its bell glows. Her eyes follow the motion and widen, and the edge of the light travels across her cheek. She turns her head a little toward the person standing just beside the camera, still watching the tank out of the corner of her eye. <Subject 1> (S1) says with quiet excitement in a light child’s voice, <d>[Chinese] 妈妈，它像把小伞！</d> She opens her mouth on the first two syllables, pauses to check that the listener is looking, then finishes the sentence in one clear breath. Her mouth opens on the last syllable and her lips meet again.\n\nDuring the last second and a half she smiles, tilts her chin and follows the jellyfish upward with her eyes. Its trailing strands drift past the spot where the bell was first visible. The steady camera keeps her cheek, eyes and mouth sharply outlined against the blue throughout the reaction. The bubbles continue to rise as the room becomes quiet again.\n\noverall_soundscape:\nA distant filtration pump gives the room a soft continuous hum. Delicate bubbling is audible near the tank.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "妈妈，它像把小伞！"
   ],
   "order": 145,
   "people": 1,
   "variation": {
    "base": "C03",
    "cn": "保留女孩的人像图和水母上浮的画面，女孩改口告诉妈妈水母像把小伞。",
    "en": "With the same portrait and rising jellyfish, the girl tells her mother it looks like a little umbrella.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.1862
  },
  {
   "id": "DVR08",
   "ratio": 1.826086956521739,
   "title": [
    "Recast the Person on the Right",
    "更换右侧人物"
   ],
   "desc": [
    "A woman in a mustard shirt turns the plan toward her colleague, who folds her arms to study it.",
    "穿姜黄衬衫的女工把图纸转向同伴，对方收拢双臂，低头细看。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR08.jpg",
   "file": "media/DVR08.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR08-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR08-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat. Transfer the movement, gaze and expression of the performer on the left in <Video 1> to this person.\n<Subject 2> is a young woman with a long black braid, a mustard yellow work shirt with rolled sleeves and a dark denim apron. Transfer the movement, gaze and expression of the performer on the right in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A boatbuilder shows her colleague a large paper plan. Text specifies the new cast. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the left in <Video 1>. Give the new character the appearance described in the prompt.\n<Subject 2> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer on the right in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nA fixed waist-up two-shot in a boatbuilding shed. Overcast daylight enters through a long window above wooden ribs and coils of rope.\n[Shot 1] <Subject 1>, a woman with graying hair in a short bob, wide dark spectacles and a midnight blue linen work coat, is on the left. <Subject 2>, a young woman with a long black braid, a mustard yellow work shirt with rolled sleeves and a dark denim apron, is on the right. Both are seated with their eyes lowered. The younger woman reaches to her right, lifting a broad sheet of cream drawing paper into view around 00:01.100. She turns the curved sheet toward her colleague. The woman on the left looks down, bringing both forearms together in front of her chest while the younger woman lowers the sheet below the frame. The paper crackles as it bends. Both hold their attention on the plan in silence. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA gull calls far outside. The foreground sound is stiff paper unfolding, followed by a soft brush of sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 146,
   "people": 2,
   "variation": {
    "base": "Y06",
    "cn": "左侧女子和船厂不变，右侧展开图纸的人换成梳长辫、穿姜黄色工装的女工。",
    "en": "A woman with a long braid and a mustard work shirt unfolds the plan on the right. The woman on the left and the boatyard stay the same.",
    "dimension": "identity",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 3.02
  },
  {
   "id": "DVI12",
   "ratio": 1.7916666666666667,
   "title": [
    "Wave Away the Steam",
    "改为挥手扇蒸汽"
   ],
   "desc": [
    "As steam rises from the pot, the woman sweeps one hand toward the window. She smiles and leans in again.",
    "锅里冒出蒸汽，她朝窗边挥了一下手，笑着又俯身去看。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI12.jpg",
   "file": "media/DVI12.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI12-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older woman with short graying hair and an olive green cardigan over a floral blouse in <Picture 1>.\n\nsummary:\n[reference generation] An older woman waves steam away from a pot. <Picture 1> defines the appearance of <Subject 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the older woman with short graying hair and an olive green cardigan over a floral blouse from <Picture 1> throughout the shot.\n\ndetailed_description:\nThis live-action portrait is set in a kitchen in warm morning light.\n[Shot 1] A single shot lasts 5.17 seconds. A locked portrait at kitchen counter height frames <Subject 1> from the chest up, with a bright rectangular window behind her and the edge of a deep iron pot visible at the bottom left. Her short graying hair, olive green cardigan and floral blouse match <Picture 1>. She leans toward the pot to check the water. A plume of white steam rises from the pot with a sudden hiss. She lifts one open hand to shoulder height beside the pot and sweeps the steam toward the window in one broad motion. The plume bends sideways. She lowers her hand below the counter, leans back in to peer at the water and smiles. Her face stays clear of the steam.\n\noverall_soundscape:\nThe close burble of water reaching a boil, a growing hiss and the quiet tick of a stove. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 147,
   "people": 1,
   "variation": {
    "base": "X23",
    "cn": "沿用人物图、厨房和沸水声，女子改为抬手扇开蒸汽，再凑近锅边。",
    "en": "In the same kitchen, the woman waves away the steam and leans back in as the water boils.",
    "dimension": "action",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.7227
  },
  {
   "id": "DVA11",
   "ratio": 2.4,
   "title": [
    "Replace the Reply with a Joke",
    "把回答换成玩笑"
   ],
   "desc": [
    "The woman asks about a missing puzzle piece. This time the young man jokes that her arm ate it.",
    "女子问是不是少了一块拼图。这回，年轻人开玩笑说是她的胳膊吃了。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVA11.jpg",
   "file": "media/DVA11.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady eye-level two-shot frames a middle-aged woman (S1) with silver-streaked hair and a blue sweater on the left and a young adult man (S2) with dark curls and a maroon shirt on the right. They lean over a nearly finished landscape puzzle visible at the bottom of the frame. A brass reading lamp gives the room a warm glow.\n\nThe woman turns slightly toward him and asks in an amused British English voice, <d>[English] Missing a piece?</d> She closes her lips and raises an eyebrow. After a clear pause, he glances down to his right and replies in a softer male British English voice, <d>[English] Your arm ate it.</d> He closes his mouth. She looks down, lifts her elbow and grins. Both faces stay visible and only the current speaker moves their lips.\n\noverall_soundscape:\nQuiet living-room ambience, clear alternating voices and a soft fabric brush when the elbow lifts.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Missing a piece?",
    "Your arm ate it."
   ],
   "order": 148,
   "people": 2,
   "variation": {
    "base": "W04",
    "cn": "两人仍在拼图，男子的回答从指位置改为开玩笑。",
    "en": "Keep the puzzle and the first question. The man jokes instead of giving directions.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.3714
  },
  {
   "id": "DVI04",
   "ratio": 2.6666666666666665,
   "title": [
    "Add a Camera Pullback",
    "改为镜头拉远"
   ],
   "desc": [
    "The camera pulls back from the seated man’s face to reveal a visitor hurrying toward his table.",
    "镜头从坐着的男子脸上拉远，露出树下的桌案和从右侧匆匆走来的访客。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI04.jpg",
   "file": "media/DVI04.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI04-i1.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 5.83-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a continuous shot in a courtyard under cool daylight. The camera begins close on the face of a man in a dark blue robe and pulls back at a slow, steady pace. He sits on the left at a low wooden table under a leafy tree. The entrance comes into view on the right. As the view widens, a man in pale blue robes enters from the right, moving quickly across the paving. His sash and hem swing in time with his steps. As he approaches the table the seated man turns his head. The visitor slows, plants his feet beside the table and leans over it. The camera settles into a wide view. Their positions and the entryway, hanging sign, tree and lanterns converge on the exact final view in <Picture 1>.\n\noverall_soundscape:\nFast leather-soled steps on stone that stop at the table, rustling leaves and a quiet courtyard. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 149,
   "people": 2,
   "variation": {
    "base": "X15",
    "cn": "保持浅蓝衣男子赴约的动作和院落尾帧，镜头从深蓝衣男子的近景缓缓拉远。",
    "en": "The camera pulls back from the seated man during the same entrance and settles on the courtyard in the final frame.",
    "dimension": "camera",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.3335
  },
  {
   "id": "DVI18",
   "ratio": 2.1904761904761907,
   "title": [
    "English to Spanish",
    "英语改为西班牙语"
   ],
   "desc": [
    "The man asks how much time is left in Spanish. His companion shouts “¡Dos minutos! ¡Vamos!” over the crowd.",
    "男子用西语问还剩多久，女伴高声回答“还有两分钟！加油！”，看台随即爆发欢呼。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI18.jpg",
   "file": "media/DVI18.mp4",
   "family": "T2VA",
   "seconds": 5.875,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady shoulder-level two-shot frames two adult football fans in a stadium. A bearded man (S1) in a green jersey on the left looks at a woman (S2) wearing a striped scarf on the right. Stadium lights illuminate both faces, with rows of supporters softly out of focus behind them.\n\nThe man asks in a low, anxious Spanish voice, <d>[Spanish] ¿Cuánto tiempo nos queda?</d> He closes his lips. The woman glances up at the field, turns to him and shouts in a bright Spanish voice, <d>[Spanish] ¡Dos minutos! ¡Vamos!</d> Both look toward the pitch as the stadium erupts in cheers.\n\noverall_soundscape:\nA low crowd murmur gives way to a roar of excitement and scattered applause at the end.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "¿Cuánto tiempo nos queda?",
    "¡Dos minutos! ¡Vamos!"
   ],
   "order": 150,
   "people": 2,
   "variation": {
    "base": "T09",
    "cn": "保留球场、发言顺序和欢呼声，把询问剩余时间的英语对话换成西班牙语。",
    "en": "The same exchange about time left plays out in Spanish, with the same turn order and crowd reaction.",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.881
  },
  {
   "id": "DVR18",
   "ratio": 2.142857142857143,
   "title": [
    "New Audition Dialogue",
    "台词改为鼓励试镜"
   ],
   "desc": [
    "The woman nods and reassures her friend that tomorrow’s audition will go well.",
    "卷发女子轻轻点头，告诉对方准备了这么久，明天试镜一定没问题。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR18.jpg",
   "file": "media/DVR18.mp4",
   "family": "TV2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR18-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR18-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with voluminous curly brown hair wearing a houndstooth blazer. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the bright interior with white columns and a light blue partition, <Subject 1> offers encouragement and ends with a slight smile. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the bright interior with white columns and a light blue partition.\n\ndetailed_description:\nThe lighting is soft, even, and diffused, creating a clean, contemporary visual aesthetic with a cool-toned background contrasting against her warm skin tones, brown hair, and vivid red lips.\n\n[Shot 1] Following the composition and camera behavior of <Video 1>, an eye-level, static close-up shot frames a woman, <Subject 1> (S1), on the left side of the composition against a softly blurred, brightly lit indoor background featuring white structural columns and a light blue partition with pink shapes on the right. Use the performance timing from <Video 1> for this beat: <Subject 1> offers encouragement and ends with a slight smile. The woman has voluminous, shoulder-length, curly dark brown hair, bright red lipstick, and a gold circular pendant earring hanging from her visible right ear. She wears a brown-and-white houndstooth blazer.\n\nAt the start of the clip, her head is tilted slightly downward to the right with her eyes closed and lips softly closed. She swiftly opens her eyes, raises her head slightly, and gazes steadily toward the lower right off-screen space as she begins speaking in Mandarin in a clear, brisk, and encouraging medium-pitched voice: <d>[Chinese] 你准备了这么久，明天试镜肯定没问题。</d> While speaking the first clause, her eyebrows lift slightly and her head nods subtly for emphasis, causing her curls and gold earring to sway gently. After a brief pause between the two clauses, she widens her eyes slightly and delivers the second phrase with an earnest, reassuring inflection. In the out-of-focus background on the far left, a dark silhouette walks past from right to left as she finishes speaking. Following her final word, she closes her mouth into a gentle, slight smile while maintaining her steady gaze toward the right against a quiet indoor room tone.\n\noverall_soundscape:\nQuiet room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你准备了这么久，明天试镜肯定没问题。"
   ],
   "order": 151,
   "people": 1,
   "variation": {
    "base": "APP-23-2",
    "cn": "保留卷发女子的点头和微笑，台词改为鼓励对方去试镜。",
    "en": "The woman keeps her nod and smile as she encourages the listener to audition.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.2951
  },
  {
   "id": "DVR20",
   "ratio": 2.0,
   "title": [
    "Change the Second Sentence",
    "改第二句台词"
   ],
   "desc": [
    "The presenter takes notes and looks up as she introduces a report on the old wharf, ten years after the move.",
    "她一边记笔记，一边介绍下周的老码头搬迁十周年专题，说到结尾时抬起头。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR20.jpg",
   "file": "media/DVR20.mp4",
   "family": "TV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR20-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR20-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a dark navy and white vertically striped shirt. Use the corresponding performer in <Video 1> for this person’s gestures, gaze, expression, and their timing.\n<Video 1> provides the shot composition, camera movement or fixed viewpoint, and performance rhythm.\n\nsummary:\n[reference generation] In the office desk and surrounding workspace, <Subject 1> describes the upcoming feature from her office desk. Follow the composition, camera behavior, and performance rhythm of <Subject 1> in <Video 1>.\n\nretention_analysis:\n<Subject 1>: attribute_transfer - Transfer the timing and rhythm of the corresponding performance from <Video 1>, including the shifts in gesture, gaze, and expression described in the shot.\n<Video 1>: fully_preserved - Follow the camera behavior and placement of the figures within the frame, and keep the performance beats in the same order and rhythm. Set the target in the office desk and surrounding workspace.\n\ndetailed_description:\n[Shot 1] Following the composition and camera behavior of <Video 1>, a static, eye-level medium shot with a shallow depth of field frames an adult woman, <Subject 1> (S1), seated at an office desk in a cool-toned, softly lit indoor setting. Use the performance timing from <Video 1> for this beat: <Subject 1> describes the upcoming feature from her office desk. She has dark, wavy hair tied back with a loose side-swept bang, and wears small hoop earrings, a silver rectangular watch on her right wrist, a silver ring on her right ring finger, a gray lanyard, and a dark blue-and-white vertically striped collared shirt with tied three-quarter sleeves. Behind her, out-of-focus black mesh office chairs and gray glass-paneled cabinets filled with white binders line the background. In the foreground, a gray printer and two angled white tablet screens sit on the left, while a white tumbler with a clear lid and a green-labeled bottle with a red cap rest on the right.\n\nAt the start of the clip, the woman has her eyes closed and her head tilted slightly back and to her right, holding a white pen in her raised right hand with her index finger resting against her lower lip. She opens her eyes, lowers her head and right hand toward the desk surface, and gazes downward while beginning to speak in clear, measured Mandarin with a calm, professional tone, saying, <d>[Chinese] 还有我们的专题，</d> She pauses briefly while looking down at the desk and moving her right hand slightly, then continues at a steady pace, <d>[Chinese] 下个礼拜的专题呢，是老码头搬迁十周年的追踪报道。</d> As she finishes the sentence, she raises her head and eyes to look directly forward, straightening her posture slightly before her lips part softly as the clip ends. Throughout the scene, a subtle, low-volume ambient room tone underlies her close-mic'd voice.\n\noverall_soundscape:\nLow indoor room tone.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "还有我们的专题，",
    "下个礼拜的专题呢，是老码头搬迁十周年的追踪报道。"
   ],
   "order": 152,
   "people": 1,
   "variation": {
    "base": "APP-23-3",
    "cn": "同一张办公桌前，女子保留运笔和抬眼的动作，把第二句换成介绍老码头的专题。",
    "en": "The presenter writes and looks up at the same desk, now introducing a feature on the old wharf in her second line.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.2851
  },
  {
   "id": "DVI14",
   "ratio": 1.826086956521739,
   "title": [
    "Replace Jellyfish with Seahorse",
    "水母换成海马"
   ],
   "desc": [
    "A golden seahorse rises past the glass. The girl follows its curled tail with her eyes and calls out that it glows.",
    "一只金色海马沿玻璃上游。女孩的视线跟着卷起的尾巴向上移，惊喜地说它会发光。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI14.jpg",
   "file": "media/DVI14.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI14-i1.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the girl with dark bangs, a small flower hair clip and a burgundy top with a ruffled collar in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> watches a luminous golden seahorse drift upward in a public aquarium. <Picture 1> defines the girl’s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Her facial features, bangs, pale flower clip and ruffled burgundy neckline follow <Picture 1> throughout the shot.\n\ndetailed_description:\nThis is a realistic aquarium portrait with soft cyan light on the glass and a warmer reflected light on the girl’s skin.\n[Shot 1] A close shot from the visitor side of a large curved tank places <Subject 1> on the left in a clear three-quarter view. The small flower clip from <Picture 1> sits above her ear, and the burgundy collar with its pale ruffle is visible below her chin. On the right a bright golden seahorse floats upright against deep cobalt water. Its curved body is about the size of her cheek in the frame. A small fin quivers along its back and its tail curls into a tight spiral. A few tiny bubbles rise along the far edge of the tank. The lens looks along the tank wall so the girl’s face and the seahorse are visible beside each other.\n\nThe seahorse beats its little fin and rises slowly into a shaft of brighter blue light. The ridges along its back glow gold. Her eyes follow the motion and widen, and the edge of the light travels across her cheek. She turns her head a little toward the person standing just beside the camera, still watching the tank out of the corner of her eye. <Subject 1> (S1) says with quiet excitement in a light child’s voice, <d>[Chinese] 你看，它会发光！</d> She opens her mouth on the first two syllables, pauses to check that the listener is looking, then finishes the sentence in one clear breath. Her lips round at the end and meet again.\n\nDuring the last second and a half she smiles, tilts her chin and follows the seahorse upward with her eyes. Its curled tail passes the spot where its head was first visible. The steady camera keeps her cheek, eyes and mouth sharply outlined against the blue throughout the reaction. The bubbles continue to rise as the room becomes quiet again.\n\noverall_soundscape:\nA distant filtration pump gives the room a soft continuous hum. Delicate bubbling is audible near the tank.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你看，它会发光！"
   ],
   "order": 153,
   "people": 1,
   "variation": {
    "base": "C03",
    "cn": "保留女孩的人像图、台词和水族馆机位，把白色水母换成一只发光的金色海马。",
    "en": "A glowing golden seahorse replaces the jellyfish while the girl, her line and the aquarium framing stay the same.",
    "dimension": "object",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.1799
  },
  {
   "id": "Q01",
   "ratio": 2.75,
   "title": [
    "Recasting a Seated Conversation",
    "双人对白场景换角"
   ],
   "desc": [
    "Two friends tease each other about a bowl of beef noodles. She gives him a light pat on the shoulder as he looks down and laughs.",
    "两人在面馆里为一碗牛肉面互相逗趣。她轻拍他的肩膀，他低下头笑了。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Q01.jpg",
   "file": "media/Q01.mp4",
   "family": "TV2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Q01-v1.jpg",
     "kind": "video",
     "src": "inputs/Q01-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a middle-aged woman with a smooth chestnut bob, straight bangs, an ivory blouse and a rust-colored cardigan. Use the timing, movements and expressions of the left performer in <Video 1>.\n<Subject 2> is a young man with thick sandy curls, dark round glasses and a sky-blue denim jacket over a white T-shirt. Use the timing, movements and expressions of the right performer in <Video 1>.\n<Video 1> is the silent performance and scene reference for both characters. It establishes the setting, viewpoint and framing.\n\nsummary:\n[reference generation] Two friends at a noodle shop work out whose order has arrived. The text supplies both new appearances. Follow <Video 1> for the setting and both performances.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Transfer the left performer’s movement, gaze and expression to the new character described in the text.\n<Subject 2> (appears in [Shot 1]): attribute_transfer - Transfer the right performer’s movement, gaze and expression to the new character described in the text.\n<Video 1> (scene, camera and performance): fully_preserved - Retain the original setting, light, composition, shot length and gestures. The two people have new faces, hair and clothes.\n\ndetailed_description:\nA live-action two-shot in a small, dimly lit noodle shop keeps both faces clear against the soft amber light of the counter.\n[Shot 1] The camera holds the same eye-level position as <Video 1>. Keep the dark upright beam on the far left, the orange noodle poster behind the left seat and the wooden shelves across the back. The woman with chestnut bangs and a rust cardigan, <Subject 1>, sits on the left with her arms folded. The young man with sandy curls and round glasses, <Subject 2>, sits on the right, angled toward her.\n\nThe woman turns her head slightly to the right. Beginning just after the opening frame, <Subject 1> (S1) asks in a warm, slightly husky female Mandarin voice, <d>[Chinese] 哎，那碗牛肉面，是给我的？</d> She closes her mouth and holds his gaze. At about three seconds, <Subject 2> (S2) raises his eyebrows and replies with a teasing lilt in a bright young male Mandarin voice, <d>[Chinese] 你猜呢？</d> His smile stays quiet while she answers. Around the fourth second <Subject 1> (S1) turns her eyes toward the counter, saying, <d>[Chinese] 我哪知道。</d>\n\nAfter a short pause, <Subject 2> (S2) turns toward her with a grin and says, <d>[Chinese] 快凉啦！</d> She turns back, unfolds her arms and gives his near shoulder one light pat as in the closing movement of <Video 1>. He looks down and smiles. Each voice comes from the visible speaker alone. The framing stays steady for the entire eight seconds.\n\noverall_soundscape:\nFaint kitchen ventilation and one distant clink of a bowl under the conversation. A sleeve brushes the denim jacket at the final pat.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "哎，那碗牛肉面，是给我的？",
    "你猜呢？",
    "我哪知道。",
    "快凉啦！"
   ],
   "order": 154,
   "people": 2,
   "dialogue": true,
   "scene": "original",
   "gain": 0.389
  },
  {
   "id": "DVR04",
   "ratio": 1.7916666666666667,
   "title": [
    "Flower Shop Setting",
    "换成花店"
   ],
   "desc": [
    "A bell rings beside a window full of red tulips. The woman glances up toward the street, then lowers her eyes again.",
    "红色郁金香摆满了橱窗。门铃响起，她抬眼望向街边，又低下了头。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR04.jpg",
   "file": "media/DVR04.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR04-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR04-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR04-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with wavy dark brown hair, small gold hoops and a pale beige coat with a quilted collar from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the composition and use the flower shop described below.\n\nsummary:\n[reference generation] A passerby glances up beside the window of a flower shop. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance outside the flower shop.\n\ndetailed_description:\nBunches of scarlet tulips in tall glass vases fill the left side of a florist’s window. A deep green window frame, ivory tissue paper and soft reflections of street lights surround the figure slightly right of center. The view is chest-up and nearly stationary.\n[Shot 1] <Subject 1>, a woman with wavy dark brown hair, small gold hoops and a pale beige coat with a quilted collar, is in the center. Her eyes drift down and her chin follows a little. At about 00:02.300 a small bell sounds from the entrance, and she looks up toward the street at frame left. Her shoulders stay relaxed. She holds this sidelong look briefly and turns her gaze down again. The coat and hair follow the small shift of her body near the end. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nDistant traffic on a cold street and one light shop-door bell. No conversation.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 155,
   "people": 1,
   "variation": {
    "base": "Y08",
    "cn": "人物、抬眼动作和门铃不变，金色纸星橱窗换成摆满红色花束的临街花店。",
    "en": "The same woman looks up at the same bell, now beside a florist’s window full of red bouquets.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.7413
  },
  {
   "id": "DVR12",
   "ratio": 2.0,
   "title": [
    "Vault Setting",
    "换成库房"
   ],
   "desc": [
    "The bookseller lifts a blue ledger from its case and turns it toward the woman. Brass drawers line the wall behind them.",
    "掌柜从皮箱里抽出蓝色账本，转向身旁的女子。两人身后是一整面黄铜抽屉。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR12.jpg",
   "file": "media/DVR12.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR12-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR12-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR12-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR12-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman with long dark hair swept back, small earrings and a white blouse in <Picture 1>. Her gaze follows the performer on the left of <Video 1>.\n<Subject 2> is the older man with wire-rim glasses low on his nose, a dark cloth cap, a mustache and a textured gray vest in <Picture 2>. His hands follow the performer on the right of <Video 1>.\n<Video 1> is the silent reference for the shot framing, camera movement and timing of the performance.\n\nsummary:\n[reference generation] <Subject 2> lifts a blue ledger from a case and shows it to <Subject 1> in a bank vault. The lifting motion and change of gaze come from <Video 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain her face, long hair and white blouse as she watches the book.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Retain his glasses, cap, facial hair and gray vest as he lifts and presents the ledger.\n<Video 1> (single-shot framing and performance timing): fully_preserved - follow its camera path and action sequence throughout the shot. Cast and surroundings are defined independently.\n\ndetailed_description:\nRows of small brass safe-deposit drawers fill the back wall of a bank vault. A section of the round steel door is visible on the far left. A pendant lamp picks out the corners of an open leather case on the counter.\n[Shot 1] Use the gentle lateral drift and waist-up framing of <Video 1>. <Subject 1> from <Picture 1> stands on the left, her hand resting against the open case. <Subject 2> from <Picture 2> stands close on the right, looking down through his glasses. In the first second he draws a thick blue clothbound ledger vertically from the case. The spine scrapes softly against the leather. He catches the cover in his other palm near 00:01.100 with a distinct, muted slap. He rotates the book so the broad blue cover faces the woman, lowers it to chest height and steadies it between them. Her eyes travel up from the book to his face as he turns toward her. Hold the glance, with the book still in his hands, to the end of the 4.46-second shot.\n\noverall_soundscape:\nA light leather creak, the scrape of a binding and one soft slap as the book meets the palm. Quiet room tone continues without speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 156,
   "people": 2,
   "variation": {
    "base": "R06",
    "cn": "两人、皮箱与取书动作不变，旧书店换成满墙黄铜抽屉的库房。",
    "en": "The same bookseller lifts the ledger from its case for the same visitor, now in a vault lined with brass drawers.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 1.6218
  },
  {
   "id": "DVI22",
   "ratio": 2.4,
   "title": [
    "Switch to Watercolor",
    "改为水彩风格"
   ],
   "desc": [
    "A blue figure walks along a ridge painted in ochre. As the sand clears, a trail of footprints comes back into view.",
    "蓝衣人沿着赭色沙脊向前走。飞沙散去，一串脚印重新显现。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI22.jpg",
   "file": "media/DVI22.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A still panoramic shot in hand-painted watercolor animation at sunset silhouettes a lone hiker in a cobalt jacket and dark hiking trousers against a golden sand ridge. The entire body is visible. Side lighting draws fine ripples across the face of the dune, with long shadows to the right. Loose ochre washes describe the dune, with dry brush marks along the crest and a crisp cobalt outline around the walker. The texture of cold-pressed paper remains visible in the sky.\n\nThe hiker walks along the crest from left to right, feet sinking into the soft sand. A gust lifts a fine stream of sand off the ridge and sends it horizontally across the slope. The walker turns a shoulder into the wind, pauses and watches the amber grains drift away. Tracks behind the boots remain visible as the air clears.\n\noverall_soundscape:\nMuted crunches in soft sand give way to a dry wind gust and the hiss of airborne grains. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 157,
   "people": 1,
   "variation": {
    "base": "W17",
    "cn": "保留蓝衣人、沙脊、脚印和风声，把落日实拍画面改成水彩动画。",
    "en": "The hiker, ridge, footprints and wind remain in a watercolor animation of the same sunset walk.",
    "dimension": "style",
    "changedRefs": []
   },
   "scene": "",
   "gain": 6.8391
  },
  {
   "id": "DVI24",
   "ratio": 2.4,
   "title": [
    "Make the Bird Land",
    "改为纸鸟落在帽上"
   ],
   "desc": [
    "A white paper owl flutters down onto the traveler’s green hat and folds its wings. The lantern swings below.",
    "白色纸鸮扇着翅膀落在旅人的绿帽上，收起双翼。下方的小灯笼轻轻摇摆。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI24.jpg",
   "file": "media/DVI24.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] An original layered paper-cut animation in a miniature midnight forest. A paper traveler in a vivid yellow coat and an oversized green hat walks along a folded white path. Layered indigo fir trees rise behind the traveler. A round lantern glows amber at their side. The side view reveals the cut edges and fine grain of the paper.\n\nThe camera moves smoothly alongside the traveler. A folded paper owl perched above the path opens both wings with a dry rustle and glides across the lantern light. The traveler stops and lifts their head to follow its flight. The owl circles down and lands on the broad green hat with a tiny tap. It folds both wings against its sides. The traveler stays still with the little white paper owl perched on top of the hat for the rest of the shot. The lantern swings once, casting an elliptical shadow along the path, then settles.\n\noverall_soundscape:\nLight dry taps of footsteps, a sudden flutter of stiff paper, a light tap on the hat and a soft creak as the lantern swings. No voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 158,
   "people": 1,
   "variation": {
    "base": "W20",
    "cn": "保留剪纸森林和灯笼，纸鸟改为落在旅人的绿帽上，收拢双翅。",
    "en": "In the same paper forest, the bird settles on the traveler’s green hat and folds its wings above the lantern.",
    "dimension": "action",
    "changedRefs": []
   },
   "scene": "",
   "gain": 10.7152
  },
  {
   "id": "DVI16",
   "ratio": 2.0,
   "title": [
    "Outdoor Forge Setting",
    "换成露天锻炉"
   ],
   "desc": [
    "Against a snowy mountain skyline, the smith brings his hammer down once. Sparks scatter across the anvil.",
    "铁匠背后是雪山与松林。他落下一锤，火星从砧面飞散。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI16.jpg",
   "file": "media/DVI16.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI16-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with long dark hair brushed back from his face, a short mustache and a dark high-collared coat in <Picture 1>.\n\nsummary:\n[reference generation] <Subject 1> strikes a heated iron bar once and listens to the ring of the anvil. <Picture 1> supplies his appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His angular face, brushed-back hair, facial hair and dark coat follow <Picture 1> throughout the shot.\n\ndetailed_description:\nOrange forge light and the blue of late evening meet across a smith’s face in a live-action mountain scene.\n[Shot 1] A fixed, slightly low medium shot shows <Subject 1> at an anvil on an open stone terrace overlooking snow-covered peaks. A dark ridge of pines runs below the peaks in the distance. His long hair is swept back, leaving his brow and cheekbones clear. Blue light reflected off the snow outlines the shoulders of his dark coat, while the glow from a small hearth warms one side of his face. The flat top of a heavy steel anvil crosses the bottom third of the shot. A short bar of orange-hot metal lies across it, held steady by long tongs in his left hand. In his right hand a compact hammer hangs clear of the glowing bar. The side view keeps the hammer, the work surface and his face distinct.\n\nHis gaze stays fixed on the bright tip of the bar. He raises the hammer to shoulder height beside his head. For a moment his forearm is still. Near the midpoint of the shot his elbow drops and the hammer travels in one short downward arc. The flat head meets the glowing metal with a single hard clang. Several tiny orange flecks scatter away from the contact point and go dark almost immediately. The hammer rebounds a few centimeters. A clear metallic ring lingers above the quiet crackle of the hearth.\n\nHe lowers the hammer beside the anvil and leans forward slightly to examine the flattened end of the bar. His lips remain closed. The orange glint in his eyes shifts as his head moves, and his concentrated expression eases. The camera stays still while the last trace of the ringing note decays, the bar resting firmly on the anvil.\n\noverall_soundscape:\nA low fire crackle and a faint wind over the open terrace surround the metallic ring of the hammer.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 159,
   "people": 1,
   "variation": {
    "base": "C18",
    "cn": "保留铁匠人像和一次落锤，把傍晚的室内铁匠铺换成雪山前的露天锻炉。",
    "en": "The same smith strikes once at an open-air forge against snow-covered peaks.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.2692
  },
  {
   "id": "DVI26",
   "ratio": 2.4,
   "title": [
    "Lakeside Tent Setting",
    "换成湖边帐篷"
   ],
   "desc": [
    "From a green tent overlooking the lake, a wildlife photographer hears the geese and remarks on their early return.",
    "绿色帐篷外是湖面和芦苇。摄影师听到雁鸣，轻声说它们早回来了一个月。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI26.jpg",
   "file": "media/DVI26.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] In a static medium close-up inside an olive-green canvas tent by a lake, a Black male wildlife photographer (S1) in a khaki field jacket faces slightly left of the lens. He wears a pair of binoculars on a neck strap. A triangular opening in the green canvas behind him frames the lake in the last light of the day. Rolled flaps and heavy seams in the canvas border the view.\n\nHe listens to a distant flock of geese, raises his eyebrows and says softly in a clear, resonant American English voice, <d>[English] They came back a month early.</d> His lips come together distinctly on back and month. He pauses with his mouth closed and looks toward the lake.\n\noverall_soundscape:\nA few distant goose calls at the beginning fade into quiet wind in the reeds.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "They came back a month early."
   ],
   "order": 160,
   "people": 1,
   "variation": {
    "base": "U02a",
    "cn": "保留摄影师的装束、台词和雁鸣，把木制观鸟屋换成湖畔的绿色帐篷。",
    "en": "A green canvas tent replaces the wooden hide while the photographer’s gear, line and the goose calls stay the same.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.2131
  },
  {
   "id": "DVR14",
   "ratio": 2.0,
   "title": [
    "City Skyline Background",
    "换成城市夜景"
   ],
   "desc": [
    "The woman tells her companion what she wants to do. City lights glow through the windows behind them.",
    "女子向身旁的男子说起自己的心愿。落地窗外，城市的灯火在夜色里亮着。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR14.jpg",
   "file": "media/DVR14.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR14-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR14-i2.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/DVR14-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR14-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated on a sofa speaking to <Subject 2> beside her in a quiet indoor setting. <Subject 1>'s appearance is referenced from <Picture 1>, <Subject 2>'s appearance is referenced from <Picture 2>, and the single static medium two-shot composition, pacing, and performer actions are referenced from <Video 1>. Her dialogue is presented as on-screen speech.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the woman's facial features, white blazer, black top, earring, ring, and seated posture are consistently maintained across the shot. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained. The task retains the profile orientation. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video uses a realistic live-action style with warm indoor lighting, soft background bokeh, and a static medium two-shot framing.\n[Shot 1] A static medium two-shot reproduces <Video 1>'s composition and pacing: <Subject 1>, the woman in the white blazer over a black top from <Picture 1>, sits on the left side of a beige sofa, her body angled slightly toward the right. Her left arm is extended along the back of the sofa, her hand relaxed and her ring visible, while a dark gray cushion rests beneath the arm. <Subject 2>, whose appearance follows <Picture 2>, sits on the right in profile, facing her, with his head turned toward her, his rimless glasses visible, and his hands out of frame. Behind them, a wall of floor-to-ceiling windows overlooks the city at night. A softly blurred band of blue, white and amber lights runs across distant high-rise buildings, broken only by dark vertical window frames. The framing is eye-level, with the two heads placed in the upper half of the frame and the sofa occupying the lower half; the woman's white blazer contrasts with the man's striped polo, and the beige sofa connects them across the frame. <Subject 1> (S1) begins with her gaze lowered and her lips closed, then lifts her eyes toward <Subject 2>, her lips parting as she says, <d>[Chinese] 我就是想做点儿自己喜欢做的事儿.</d> The only vocal event is her on-screen line. Her expression shifts subtly as she talks: her brows move slightly, her mouth shapes the words, and her head tilts a small amount. <Subject 2> remains still in profile, listening, his gaze directed toward her and his expression neutral and attentive. No physical interaction occurs between them, and neither performer changes seat position. The background remains unchanged. The camera holds steady throughout, with no movement, keeping both subjects in the same medium two-shot composition from start to finish; the reference video's single-shot rhythm is preserved, with the speaking action occupying the full duration and no cut, shot-size change, or camera repositioning.\n\noverall_soundscape:\nA quiet indoor room with a very low noise floor and minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我就是想做点儿自己喜欢做的事儿."
   ],
   "order": 161,
   "people": 2,
   "variation": {
    "base": "B143",
    "cn": "人物、沙发和台词不变，身后的家居陈设换成落地窗外的夜间城市灯火。",
    "en": "The same pair have the same conversation on the sofa, now against a wall of windows overlooking a city at night.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3236
  },
  {
   "id": "DVI10b",
   "ratio": 2.1052631578947367,
   "title": [
    "English to Mandarin",
    "英语改为普通话"
   ],
   "desc": [
    "The driver asks in Mandarin if the car will start. When the engine catches, his passenger grins and answers.",
    "司机用普通话问车能不能发动。引擎一响，副驾笑着接话。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVI10b.jpg",
   "file": "media/DVI10b.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVI10b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVI10b-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man with brushed-back white hair in a pale checked jacket over a pink shirt in <Picture 1>.\n<Subject 2> is the young man with short curls in a navy jacket over a gray T-shirt in <Picture 2>.\n\nsummary:\n[reference generation] <Subject 1> and <Subject 2> listen for an old car to start in a workshop. Their faces and clothing follow <Picture 1> and <Picture 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - His face, white hair, plaid jacket and pink shirt follow <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - His facial features, short curls, navy jacket and gray T-shirt follow <Picture 2> throughout the shot.\n\ndetailed_description:\nThe live-action scene has muted workshop colors and bright, diffused daylight from a large garage door.\n[Shot 1] A steady two-shot looks forward from the dashboard of a parked vintage car. On the left <Subject 1> sits behind a thin steering wheel, white hair catching the light from the windshield. The pale checks of his jacket show over the rim. On the right <Subject 2> sits in the passenger seat, short curls silhouetted against the rear window and his navy jacket open over a gray shirt. The two faces are at the same depth and framed from the chest up. A red tool cabinet and a row of hanging work lights are softly visible through the rear glass. The dashboard occupies a slim strip below their chests.\n\nThe cabin is quiet. The white-haired driver glances at the passenger, then down toward the ignition beside the wheel. <Subject 1> (S1) asks in a gravelly, doubtful Mandarin voice, <d>[Chinese] 能发动吗？</d> He closes his mouth and turns his wrist just beneath the rim of the wheel. The passenger watches in silence. The starter motor turns over twice with a strained mechanical whir, catches, then drops into a smooth, lower idle. Both men lift their eyes at the change in sound. The passenger’s shoulders relax and a surprised smile appears. <Subject 2> (S2) answers in a bright, clear Mandarin voice, <d>[Chinese] 听这声音！</d> He opens his mouth broadly on the stressed words. The driver listens, his lips closed.\n\nThe passenger finishes speaking with more than a second left in the shot. The driver smiles back and lets his hand rest on the wheel. The idle continues at an even pitch. A slight vibration in the narrow strip of dashboard catches the light, while the camera stays steady on the two relieved faces.\n\noverall_soundscape:\nA close, enclosed car interior mutes the distant workshop ambience. Engine sound is heard through the dashboard.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "能发动吗？",
    "听这声音！"
   ],
   "order": 162,
   "people": 2,
   "variation": {
    "base": "C11b",
    "cn": "两张人物图、点火动作和说话顺序不变，把司机和乘客的英语问答换成普通话。",
    "en": "The same driver and passenger switch from English to Mandarin. The engine starts between the question and the reply.",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.4315
  },
  {
   "id": "DVR06",
   "ratio": 1.7916666666666667,
   "title": [
    "Underpass Setting",
    "换成高架桥下"
   ],
   "desc": [
    "A man in a red raincoat glances toward the right edge of the frame under a row of amber lights. Tires hiss on the wet road.",
    "橙色桥灯下，红雨衣男子略向画面右侧看去，湿路上传来轮胎掠过的水声。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR06.jpg",
   "file": "media/DVR06.mp4",
   "family": "TV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "still": "inputs/DVR06-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR06-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a broad-shouldered man in his fifties with close-cropped gray hair, a square jaw and a red raincoat with the hood down. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the framing and place the action beneath the overpass described below.\n\nsummary:\n[reference generation] A man scans the road beneath an overpass at night. Text specifies the new cast. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Use the new setting and lighting described below.\n\ndetailed_description:\nA medium view under a concrete overpass on a wet night. A line of orange lamps recedes along the underside of the bridge to frame left. Thick ribbed columns fade into the mist behind the figure.\n[Shot 1] <Subject 1>, a broad-shouldered man in his fifties with close-cropped gray hair, a square jaw and a red raincoat with the hood down, is in the center. He faces the lens from slightly right of center. A car passes outside the frame with a soft rush of water. He turns his head a little toward screen right, shifting his weight as he listens. Amber light edges his hair and catches the red fabric. Keep the subtle camera drift and the small change of scale of the original. His lips stay closed and his gaze holds at the end. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nAiry night traffic and the rise and fall of wet tires passing nearby. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 163,
   "people": 1,
   "variation": {
    "base": "Y03",
    "cn": "红雨衣男子的转头与湿路车声保留，绿灯路口换成橙灯照亮的桥下通道。",
    "en": "The man in red makes the same head turn to the sound of wet tires, now under an amber-lit overpass.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.7762
  },
  {
   "id": "DVR16",
   "ratio": 2.0833333333333335,
   "title": [
    "Planetarium Background",
    "换成星空穹顶"
   ],
   "desc": [
    "Under a planetarium projection, two friends try to work out why their candidate got no votes.",
    "天文馆的投影下，两人都说投给了峰哥，却想不通他怎么一票也没得。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR16.jpg",
   "file": "media/DVR16.mp4",
   "family": "RV2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR16-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/DVR16-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR16-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young East Asian man on the left, whose whole-person appearance is defined by <Picture 1>; his visual performance is provided by the left performer in <Video 1>.\n<Subject 2> is the second young man on the right, with short dark hair and wearing a white lab coat over a green shirt; his visual performance is provided by the right performer in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video reproduces <Video 1>'s side-by-side two-shot composition and performance timeline with <Subject 1> on the left and <Subject 2> on the right in a planetarium. <Subject 1> questions why his vote for Feng-ge produced no ballots while <Subject 2> agrees and echoes his confusion. <Picture 1> supplies <Subject 1>'s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the second man's short dark hair, white lab coat over a green shirt, and right-side position are retained throughout the shot.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video is live-action, cinematic, with cool blue and purple ambient lighting under the projected night sky of a planetarium.\n[Shot 1] The camera holds a static medium close-up, reproducing <Video 1>'s side-by-side composition and continuous pacing. The frame places <Subject 1> on the left and <Subject 2> on the right, both shown from the chest up against a deep blue curved wall covered with projected white stars and fine constellation lines. The cool light falls across their faces and shirt collars while the background remains softly out of focus. <Subject 1>, whose appearance follows <Picture 1>, grips the strap over his shoulder at chest height. <Subject 2>, the second young man, wears a white lab coat over a green shirt and stands close beside him. Both bodies remain oriented mostly forward, and the only large movements are head turns and facial changes. At the opening, <Subject 1> faces slightly toward the right side of the frame, his brow furrowed and mouth open, while <Subject 2> faces forward and slightly upward with his lips pressed together. <Subject 1> (S1) says, <d>[Chinese] 有点奇怪哎,我明明投的是峰哥.</d> As he speaks, <Subject 2> turns his head toward <Subject 1>, keeping his mouth closed and listening. <Subject 1> presses his lips together, glances away, and then continues, <Subject 1> (S1): <d>[Chinese] 怎么一张选票都没有呢?</d> <Subject 2> (S2) responds, <d>[Chinese] 对啊,我.</d> His head remains turned toward <Subject 1>, and his expression echoes the same puzzlement. <Subject 1> turns his head to the right to face him with his lips pursed and brow still drawn, while <Subject 2> (S2) continues, <d>[Chinese] 明明也投峰哥.</d> The black strap and his gripping hand remain in place throughout the exchange, and the projected stars and constellation lines remain fixed behind them. The two men then settle into a brief silence, their gazes meeting across the small space between them as the static framing holds.\n\noverall_soundscape:\nQuiet indoor room ambience with a faint, low-level environmental hum and subtle room tone; no prominent physical or environmental sound effects.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "有点奇怪哎,我明明投的是峰哥.",
    "怎么一张选票都没有呢?",
    "对啊,我.",
    "明明也投峰哥."
   ],
   "order": 164,
   "people": 2,
   "variation": {
    "base": "B154",
    "cn": "两人转头接话和左侧肩带不变，彩色墙面换成天文馆的星空投影。",
    "en": "The two men turn and speak in the same order beneath a planetarium projection, the man on the left still holding his shoulder strap.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.302
  },
  {
   "id": "DVR10",
   "ratio": 2.736842105263158,
   "title": [
    "Switch to Ice Cliffs at Dawn",
    "换成晨光冰壁"
   ],
   "desc": [
    "A crewman turns to report a signal as blue ice comes into view through the windows. His colleague watches in silence.",
    "晨光照进驾驶室，窗外是蓝色冰壁。灰胡子船员转头报告发现信号，戴眼镜的同事在一旁静听。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/DVR10.jpg",
   "file": "media/DVR10.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/DVR10-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/DVR10-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/DVR10-v1.jpg",
     "kind": "video",
     "src": "inputs/DVR10-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an older man with wavy blond-gray hair, a graying beard and a brown jacket from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a woman with dark hair tied back, dark-rimmed glasses and a gray jacket from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A watch officer turns and reports a sighting. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nDawn on the bridge of a rescue vessel. Low orange sunlight falls across the steel window frames and the faces inside. Beyond the glass, a wall of blue ice rises from the sea beneath a streak of coral sky. The man in the foreground fills most of the frame. His colleague stays behind him at far right, slightly out of focus.\n[Shot 1] <Subject 1>, an older man with wavy blond-gray hair, a graying beard and a brown jacket, is on the left. <Subject 2>, a woman with dark hair tied back, dark-rimmed glasses and a gray jacket, is on the right. He turns from screen right to look past the left side of the camera in the first second. As the camera pushes in, his eyes narrow and his brow tightens. The woman looks on silently. At 00:03.700 <Subject 1> (S1) reports in a firm low male voice, <d>[Chinese] 我看见信号了。</d> His mouth opens clearly on the words and closes around 00:05.500 as he holds his gaze. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA low steady vibration of a boat engine beneath the single close male line. A faint wash of water outside.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我看见信号了。"
   ],
   "order": 165,
   "people": 2,
   "variation": {
    "base": "Y23",
    "cn": "人物、转身报信和引擎声不变，夜间港口换成日出时驶过冰山的救援船驾驶室。",
    "en": "The harbor at night gives way to an iceberg at dawn. The same crewman turns and reports the signal over the hum of the engine.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 0.3273
  },
  {
   "id": "HSA10",
   "ratio": 1.826086956521739,
   "title": [
    "Pouring Motion from Sound",
    "倾倒音效驱动动作生成"
   ],
   "desc": [
    "A farmer tips a woven basket over a wooden bin. Corn tumbles out in a rush, followed by a few stray ears.",
    "农妇倾斜竹筐，玉米一股脑滚进木箱，最后几根才陆续掉下来。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/HSA10.jpg",
   "file": "media/HSA10.mp4",
   "family": "TA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "seconds": 3.582,
     "wave": [
      8,
      29,
      29,
      28,
      25,
      30,
      29,
      30,
      31,
      33,
      33,
      34,
      43,
      58,
      54,
      62,
      79,
      100,
      95,
      89,
      59,
      79,
      48,
      51,
      60,
      52,
      50,
      49,
      55,
      44,
      37,
      52,
      50,
      42,
      35,
      41,
      37,
      38,
      34,
      35,
      74,
      45,
      33,
      29,
      28,
      31,
      24,
      25,
      37,
      43,
      37,
      39,
      53,
      54,
      49,
      32,
      30,
      28,
      28,
      33,
      27,
      28,
      24,
      23,
      33,
      30,
      21,
      36,
      25,
      23,
      20,
      49
     ],
     "kind": "audio",
     "src": "inputs/HSA10-a1.wav",
     "role": "sfx",
     "gain": 1.4962
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the synchronized farmyard effects recording with a rising animal call, rattling impacts and dry rustling.\n\nsummary:\n[audio reuse] A farmer tips yellow corn from a shallow basket into a wooden bin. Her actions follow the complete effects track in <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - Keep the full effects recording at its original speed, level and timing. No extra sound.\n\ndetailed_description:\nA warm, naturalistic live-action scene catches late sun on the dusty walls of a farmhouse courtyard.\n[Shot 1] In a steady waist-up view a farmer in a blue cotton jacket and a rust-coloured headscarf holds a shallow woven basket above a wooden bin. Golden ears of corn are already rolling toward its rim. An off-screen animal calls in <Audio 1>. She tilts the basket forward and the corn tumbles into the bin in a short heavy clatter around 00:00.850. She raises the empty basket and taps its rim once against the bin on the second knock near 00:02.000. A few dry husks slide loose. She turns to her left with the rustling sounds in <Audio 1>, the empty basket tucked under her arm. Her lips stay closed throughout. Fine chaff drifts down in the light.\n\noverall_soundscape:\nUse only the existing animal call, impacts and dry rustling in <Audio 1>. The courtyard is free of human voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 166,
   "people": 1,
   "scene": "",
   "gain": 1.2445
  },
  {
   "id": "HSA07",
   "ratio": 2.736842105263158,
   "title": [
    "Dialogue from Separate Speech Tracks",
    "分轨对白驱动双人发言"
   ],
   "desc": [
    "The man in maroon demands an explanation. The man in blue lifts his chin and quietly denies the accusation.",
    "酒红衣男子大声质问，蓝衣男子抬起下巴，低声否认。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/HSA07.jpg",
   "file": "media/HSA07.mp4",
   "family": "TA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "seconds": 3.216,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      10,
      79,
      80,
      56,
      93,
      92,
      61,
      44,
      55,
      89,
      100,
      86,
      27,
      88,
      77,
      62,
      48,
      63,
      90,
      80,
      46,
      83,
      87,
      91,
      69,
      16,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA07-a1.wav",
     "role": "speech",
     "speakerSide": "left",
     "gain": 0.4266
    },
    {
     "num": 2,
     "seconds": 3.216,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      36,
      49,
      60,
      65,
      89,
      100,
      90,
      88,
      77,
      71,
      68,
      70,
      86,
      97,
      85,
      46,
      27,
      12,
      12,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA07-a2.wav",
     "role": "speech",
     "speakerSide": "right",
     "gain": 0.6839
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the synchronized Mandarin speech track of the man in a maroon tunic on the left (S1).\n<Audio 2> is the synchronized Mandarin speech track of the man in a dark blue robe on the right (S2).\n\nsummary:\n[audio reuse] Two martial arts students face each other on the stone terrace at a mountain gate. Keep the exchange in sync with <Audio 1> and <Audio 2>.\n\nretention_analysis:\n<Audio 1>: partially_copy - Copy the first speaker's exact speech, delivery and pauses at their original times.\n<Audio 2>: partially_copy - Copy the second speaker's exact speech, delivery and pauses at their original times.\n\ndetailed_description:\nA live-action period scene uses blue morning haze and a rim of golden sunlight.\n[Shot 1] A steady close two-shot frames two adult men angled slightly toward the lens, their mouths clearly separated against distant grey cliffs. At left a lean man with tied hair and a maroon tunic pitches his shoulders forward. From 00:00.320 to 00:01.400 the man in maroon (S1) opens his jaw wide and demands in the forceful voice of <Audio 1>, <d>[Chinese] 你为什么要害师傅？</d> His mouth closes sharply. At right the broad-shouldered man in dark blue holds his ground. From 00:01.580 to 00:02.320 the man in blue (S2) raises his chin and replies in the lower, restrained voice of <Audio 2>, <d>[Chinese] 我说了我没有。</d> He sets his jaw. Neither moves closer as the wind lifts their collars in the last second. Each listener keeps their mouth closed during the other person’s words.\n\noverall_soundscape:\nUse <Audio 1> and <Audio 2> at the original levels with the original silences between turns. No other voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你为什么要害师傅？",
    "我说了我没有。"
   ],
   "order": 167,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.3055
  },
  {
   "id": "HSA02",
   "ratio": 2.0454545454545454,
   "title": [
    "Motion Transfer with Mixed Audio",
    "双人动作迁移与混音复用"
   ],
   "desc": [
    "Two elders follow a game just out of view. The man in red looks up as his companion turns toward him.",
    "两位长者低头看着画外的棋局。灰袍长者侧过脸，红袍长者抬眼望向他。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/HSA02.jpg",
   "file": "media/HSA02.mp4",
   "family": "RVA2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/HSA02-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/HSA02-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 8.081,
     "wave": [
      50,
      100,
      90,
      57,
      55,
      57,
      56,
      52,
      52,
      52,
      50,
      51,
      96,
      60,
      66,
      69,
      63,
      52,
      51,
      52,
      58,
      50,
      60,
      54,
      52,
      49,
      51,
      55,
      59,
      47,
      48,
      52,
      49,
      56,
      52,
      49,
      48,
      54,
      51,
      44,
      40,
      40,
      48,
      43,
      45,
      50,
      52,
      49,
      47,
      40,
      37,
      50,
      39,
      48,
      56,
      59,
      52,
      47,
      43,
      37,
      34,
      39,
      38,
      36,
      38,
      39,
      72,
      46,
      36,
      29,
      31,
      29
     ],
     "kind": "audio",
     "src": "inputs/HSA02-a1.wav",
     "role": "full",
     "gain": 1.6218
    },
    {
     "num": 1,
     "still": "inputs/HSA02-v1.jpg",
     "kind": "video",
     "src": "inputs/HSA02-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly man with a white topknot, bushy white eyebrows, white moustache and red robe with dark embroidered trim from <Picture 1>. He follows the left performer in <Video 1>.\n<Subject 2> is the elderly man with a grey topknot, narrow pointed beard and layered grey robes from <Picture 2>. He follows the right performer in <Video 1>.\n<Video 1> supplies the two men's head and shoulder movements, gaze, framing and camera timing.\n<Audio 1> is the complete synchronized soundtrack, including the dry taps, outdoor ambience and music.\n\nsummary:\n[reference generation + audio reuse] Two elders watch a board game in an open bamboo pavilion. Keep their appearances from <Picture 1> and <Picture 2> and the silent reactions and camera framing from <Video 1>. Reuse all of <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, white hair, moustache and red clothing from <Picture 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep the face, tied hair, beard and grey clothing from <Picture 2>.\n<Video 1> (performance and camera): partially_preserved - Follow the eye lines, blinks, head movements and composition. Replace the room with a bamboo pavilion and keep both mouths closed.\n<Audio 1>: fully_copy - Reuse the complete soundtrack 1:1 from its first sample, preserving the mix, timing and silences. Add no further audio.\n\ndetailed_description:\nLive-action period drama in jade-green light reflected from sunlit bamboo.\n[Shot 1] In the fixed eye-level two-shot from <Video 1>, <Subject 1> in red is sharp at left. <Subject 2> in grey faces him in soft foreground profile at the right edge. Beyond them, a wooden railing and windblown bamboo leaves catch the morning sun. They watch a game just below frame. On the first two dry taps of <Audio 1>, the white-haired elder watches his companion and lowers his gaze. He blinks slowly near 00:03.800. The grey-bearded elder dips his head toward the board around 00:04.100 and lifts it slightly at 00:05.500. As the taps grow quieter, <Subject 1> raises his eyes to meet the other man's glance near 00:06.450. The man on the right looks down again. Both mouths remain still. Preserve the gentle changes of posture through the final beat.\n\noverall_soundscape:\nUse only the existing outdoor ambience and spaced board-like taps in <Audio 1>. Neither elder speaks.\n\nnon_diegetic_music:\nKeep the sustained string melody already present in <Audio 1> at its recorded level.",
   "lines": [],
   "order": 169,
   "people": 2,
   "scene": "new",
   "gain": 1.7378
  },
  {
   "id": "HSA09",
   "ratio": 2.0,
   "title": [
    "Speech and Door Sounds on Two Tracks",
    "对白与关门声分轨控制"
   ],
   "desc": [
    "A man gives a quick reply, then turns as the darkroom door slides shut behind him.",
    "男子简短地回了一句，随后转头看向身后合拢的暗房移门。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/HSA09.jpg",
   "file": "media/HSA09.mp4",
   "family": "TA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "seconds": 3.248,
     "wave": [
      4,
      4,
      4,
      11,
      64,
      94,
      71,
      84,
      40,
      100,
      81,
      39,
      31,
      22,
      10,
      12,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA09-a1.wav",
     "role": "speech",
     "gain": 1.0965
    },
    {
     "num": 2,
     "seconds": 3.248,
     "wave": [
      55,
      54,
      53,
      59,
      42,
      46,
      38,
      38,
      43,
      46,
      47,
      41,
      41,
      88,
      55,
      50,
      59,
      51,
      50,
      50,
      49,
      52,
      54,
      51,
      52,
      55,
      53,
      57,
      53,
      52,
      52,
      53,
      50,
      50,
      52,
      52,
      56,
      60,
      52,
      57,
      56,
      49,
      51,
      53,
      55,
      52,
      55,
      55,
      50,
      51,
      48,
      48,
      50,
      50,
      48,
      49,
      56,
      57,
      55,
      62,
      60,
      100,
      57,
      56,
      58,
      59,
      48,
      53,
      52,
      60,
      64,
      56
     ],
     "kind": "audio",
     "src": "inputs/HSA09-a2.wav",
     "role": "sfx",
     "gain": 4.6238
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the synchronized Mandarin speech of the young man in a dark sweater (S1).\n<Audio 2> is the synchronized effects track with rustling, rapid rattling clicks and a low impact.\n\nsummary:\n[audio reuse] A young photographer replies over his shoulder as a sliding door rattles shut behind him. Use <Audio 1> for his words and <Audio 2> for the movement of the door.\n\nretention_analysis:\n<Audio 1>: partially_copy - Keep the young man's recorded speech at its exact time, including the silence that follows.\n<Audio 2>: partially_copy - Preserve the full sequence of rustles, clicks and impacts at their recorded times.\n\ndetailed_description:\nA live-action medium close-up contrasts a darkroom’s amber light with a cool blue corridor.\n[Shot 1] A short-haired young man in a dark sweater stands just outside a photographic darkroom. The metal-framed sliding door behind him is partly open. His face is in three-quarter view with the mouth clear. Between 00:00.200 and 00:00.600 the young man (S1) glances toward someone beside the camera and gives the quiet, quick reply from <Audio 1>, <d>[Chinese] 我可不是。</d> He closes his mouth. On the click in <Audio 2> near 00:00.650 he turns toward the door. It slides along its track with a rapid rattle, narrowing the stripe of amber light on the opposite wall. On the heavier impact at 00:02.700 it reaches the jamb and stops. The young man briefly glances back without speaking. The camera stays steady.\n\noverall_soundscape:\nKeep the short male reply from <Audio 1> distinct above the rustle and mechanical motion in <Audio 2>. No further speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我可不是。"
   ],
   "order": 170,
   "people": 1,
   "scene": "",
   "gain": 1.3646
  },
  {
   "id": "SVA04",
   "ratio": 2.4,
   "title": [
    "Night Train Setting",
    "换成夜班火车"
   ],
   "desc": [
    "A courier walks down a train carriage and drops a folder on the table by the window.",
    "送件人从夜车过道走近，把一份卷宗拍在窗边的桌上。"
   ],
   "type": "audio",
   "groups": [
    "variations"
   ],
   "poster": "posters/SVA04.jpg",
   "file": "media/SVA04.mp4",
   "family": "TA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "seconds": 6.002,
     "wave": [
      31,
      35,
      37,
      36,
      29,
      29,
      32,
      40,
      34,
      30,
      30,
      33,
      34,
      27,
      34,
      38,
      36,
      35,
      31,
      36,
      32,
      32,
      34,
      31,
      33,
      45,
      34,
      49,
      31,
      32,
      27,
      31,
      27,
      28,
      31,
      31,
      23,
      25,
      24,
      27,
      28,
      26,
      27,
      23,
      29,
      26,
      28,
      32,
      55,
      54,
      44,
      41,
      54,
      100,
      46,
      37,
      40,
      33,
      39,
      33,
      31,
      29,
      29,
      21,
      16,
      16,
      17,
      17,
      20,
      14,
      12,
      13
     ],
     "kind": "audio",
     "src": "inputs/SVA04-a1.wav",
     "role": "sfx",
     "gain": 1.5136
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the sequence of footsteps, loose paper and the final heavy slap on the table.\n\nsummary:\n[audio reuse] A courier in a navy linen coat places a thick manila folder on a dimly lit wooden table on a sleeper train. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A courier in a navy linen coat places a thick manila folder on a dimly lit wooden table on a sleeper train. The fixed low camera looks across the empty desk toward the narrow passage of the carriage. Brass luggage racks line the wood panels. Beyond the window on the right, station lights slide past in the dark. The courier advances from the passage in time with the first dry footsteps from <Audio 1>. A thick folder hangs from his right hand. His dark sleeve enters the light, the paper cover rustles and he drops the folder flat in the foreground on the loud impact near 4.6 seconds. His fingers withdraw and the cream folder stays on the surface.\n\noverall_soundscape:\nUse the recorded steps, shuffle of paper and final sharp impact of <Audio 1>. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 171,
   "people": 1,
   "variation": {
    "base": "Z04",
    "cn": "保留脚步声、卷宗和拍桌的时刻，把走廊换成夜班火车的卧铺过道。",
    "en": "Keep the footsteps, file and impact timing. Move the scene to the passage of a night train.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.9275
  },
  {
   "id": "HVA08",
   "ratio": 2.142857142857143,
   "title": [
    "Voice Transfer for a Short Statement",
    "指定音色生成短句"
   ],
   "desc": [
    "A woman looks up from the little white flowers on her windowsill and shares the news with a smile.",
    "女子从窗台的白色小花上移开目光，笑着告诉身旁的人，茉莉终于开了。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/HVA08.jpg",
   "file": "media/HVA08.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 2.96,
     "wave": [
      37,
      22,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      32,
      65,
      70,
      53,
      42,
      82,
      85,
      76,
      59,
      50,
      74,
      71,
      78,
      73,
      62,
      69,
      59,
      35,
      33,
      24,
      18,
      10,
      4,
      4,
      4,
      4,
      4,
      12,
      63,
      78,
      83,
      79,
      67,
      76,
      75,
      69,
      44,
      67,
      64,
      68,
      62,
      90,
      100,
      97,
      75,
      51,
      65,
      91,
      74,
      41,
      44,
      39,
      43,
      43,
      32,
      51,
      40,
      29,
      12,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HVA08-a1.wav",
     "role": "voice",
     "gain": 0.3981
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre reference for the woman with the yellow headband (S1).\n\nsummary:\n[audio reference] A woman shares the news that her jasmine plant has finally bloomed. <Audio 1> guides only the voice of the woman with the yellow headband (S1).\n\nretention_analysis:\n<Audio 1>: reference - Give the woman with the yellow headband (S1) the soft, fine, airy female timbre of <Audio 1>. Generate the new line from the script. Leave out the original words and background sounds.\n\ndetailed_description:\nSoft light filters through a sheer curtain in a live-action morning portrait. Fresh green leaves contrast with the pale walls.\n[Shot 1] A still, eye-level chest-up shot shows a young woman with dark hair tucked behind her ears, a narrow yellow headband and an ivory knit sweater. She is just right of center beside a sunny kitchen window. At the bottom left, a small terracotta pot holds a jasmine plant with several white flowers. The blossoms sit below shoulder height, away from her face. A row of pale ceramic cups recedes into soft focus behind her. She looks down at the flowers with quiet surprise before lifting her gaze to someone beside the camera.\n\nA smile begins at the corners of her eyes as she faces forward. From 0.7 to 4.6 seconds, the woman with the yellow headband (S1) says gently in Mandarin with the voice timbre of <Audio 1>, <d>[Mandarin] 窗台上那盆茉莉，终于开花了。</d> She separates the two phrases with a light breath. Her lips round distinctly on the last few syllables, then close in a contented smile.\n\nShe looks back at the small white blossoms. The camera stays on her face, keeping the flowers in the corner of the frame. There is no answering voice.\n\noverall_soundscape:\nVery faint room tone under one clear, close voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "窗台上那盆茉莉，终于开花了。"
   ],
   "order": 172,
   "people": 1,
   "scene": "",
   "gain": 0.3673
  },
  {
   "id": "HVA05",
   "ratio": 1.8695652173913044,
   "title": [
    "Voice Transfer for an Announcement",
    "指定音色生成英语报幕"
   ],
   "desc": [
    "A host looks up from the envelope and holds the audience in suspense before announcing the winning costume.",
    "主持人从信封上抬起头，故意停了一拍，才揭晓化装比赛的获胜者。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/HVA05.jpg",
   "file": "media/HVA05.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 11.13,
     "wave": [
      46,
      37,
      74,
      50,
      73,
      80,
      66,
      66,
      39,
      66,
      72,
      62,
      34,
      4,
      16,
      55,
      38,
      46,
      67,
      31,
      85,
      43,
      68,
      67,
      26,
      23,
      61,
      49,
      82,
      100,
      62,
      49,
      57,
      74,
      37,
      36,
      70,
      27,
      71,
      70,
      63,
      50,
      43,
      47,
      55,
      94,
      29,
      45,
      30,
      43,
      49,
      71,
      62,
      30,
      64,
      26,
      17,
      4,
      52,
      57,
      68,
      40,
      39,
      78,
      69,
      51,
      29,
      67,
      26,
      70,
      66,
      26
     ],
     "kind": "audio",
     "src": "inputs/HVA05-a1.wav",
     "role": "voice",
     "gain": 3.9355
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre reference for the host in the velvet jacket (S1).\n\nsummary:\n[audio reference] A host announces the winner of a costume contest in English. <Audio 1> guides only the voice of the host in the velvet jacket (S1).\n\nretention_analysis:\n<Audio 1>: reference - Give the host in the velvet jacket (S1) the bright, high, projected female timbre of <Audio 1>. Generate the new line from the script. Leave out the original words and background sounds.\n\ndetailed_description:\nThe live-action scene uses a warm spotlight and a deep turquoise stage curtain. A soft frontal light keeps the host’s expressions easy to read.\n[Shot 1] The camera holds a steady, eye-level medium close-up of a woman with short copper curls, small pearl earrings and a dark velvet jacket over a white shirt. She stands alone at the center of a small theater stage. A few gold paper stars hang against the soft folds of the curtain. A cream envelope is visible low against her jacket, well below her chin. She glances down at the result, then looks straight ahead at the audience just above the camera.\n\nShe lifts her eyebrows with anticipation, facing the audience squarely. From 0.5 to 5.1 seconds, the host in the velvet jacket (S1) announces with theatrical emphasis in English with the voice timbre of <Audio 1>, <d>[English] And the winner of the costume contest is... the dancing teapot!</d> She pauses briefly after “is” and then opens her mouth wide on “dancing.” She finishes the final word and closes her lips in a delighted smile.\n\nThe host gives a small congratulatory nod. Her whole face stays visible as the shot holds on her smile. The room remains quiet around the announcement.\n\noverall_soundscape:\nVery faint room tone under one clear, close voice.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "And the winner of the costume contest is... the dancing teapot!"
   ],
   "order": 173,
   "people": 1,
   "scene": "",
   "gain": 1.7579
  },
  {
   "id": "HSA03",
   "ratio": 2.0454545454545454,
   "title": [
    "Portrait Animation with Mixed Audio",
    "单人像与混合音轨驱动生成"
   ],
   "desc": [
    "A young man in sunglasses defends his ambition. A smile breaks through as the guitar plays on.",
    "树荫下，戴墨镜的青年说自己有理想、有追求。吉他还在响，他嘴角慢慢扬起。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/HSA03.jpg",
   "file": "media/HSA03.mp4",
   "family": "RA2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/HSA03-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 7.022,
     "wave": [
      32,
      32,
      55,
      76,
      91,
      53,
      100,
      84,
      71,
      54,
      87,
      80,
      47,
      31,
      56,
      57,
      53,
      47,
      61,
      91,
      97,
      73,
      81,
      63,
      72,
      74,
      88,
      85,
      75,
      59,
      93,
      61,
      58,
      56,
      51,
      39,
      35,
      80,
      56,
      86,
      69,
      48,
      47,
      53,
      45,
      49,
      48,
      49,
      49,
      50,
      44,
      41,
      53,
      50,
      41,
      38,
      49,
      48,
      38,
      30,
      62,
      62,
      58,
      51,
      51,
      44,
      43,
      39,
      38,
      34,
      30,
      49
     ],
     "kind": "audio",
     "src": "inputs/HSA03-a1.wav",
     "role": "full",
     "gain": 0.6607
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with dark tousled hair, black sunglasses, a black jacket and light shirt in <Picture 1>.\n<Audio 1> is the complete synchronized soundtrack including the Mandarin speech of <Subject 1> (S1), outdoor ambience and guitar.\n\nsummary:\n[reference generation + audio reuse] On a sunlit tree-lined street <Subject 1> defends his ambition with a playful retort. Use <Picture 1> for his appearance and <Audio 1> for the complete sound.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep his face, black sunglasses, hairstyle, dark jacket and light shirt from <Picture 1>.\n<Audio 1>: fully_copy - Reuse the complete soundtrack 1:1 from its first sample, preserving the mix, timing and silences. Add no further audio.\n\ndetailed_description:\nA steady live-action medium close-up shows gold light moving across soft green foliage.\n[Shot 1] <Subject 1> sits at a shaded roadside table. His dark glasses catch a narrow reflection of the trees. His mouth is fully visible beneath them as he addresses someone just to the right of the lens. Following the male voice in <Audio 1>, <Subject 1> (S1) lifts his chin at 00:00.200 and asks, <d>[Chinese] 什么叫官迷啊？</d> He closes his lips as the bright guitar notes come forward. Near 00:01.800 <Subject 1> (S1) leans in slightly and stresses each phrase from <Audio 1>, <d>[Chinese] 这叫有理想，有追求。</d> After a short pause <Subject 1> (S1) tips his head with the final question around 00:03.600, <d>[Chinese] 懂吗？</d> He closes his lips at the end of the question and settles back with a faint smile. The camera holds through the last guitar notes.\n\noverall_soundscape:\nKeep the male dialogue, its pauses and the soft outdoor sounds in <Audio 1> exactly as recorded.\n\nnon_diegetic_music:\nPreserve the existing plucked guitar in <Audio 1> through its final note.",
   "lines": [
    "什么叫官迷啊？",
    "这叫有理想，有追求。",
    "懂吗？"
   ],
   "order": 174,
   "people": 1,
   "scene": "",
   "gain": 0.8128
  },
  {
   "id": "HSA04",
   "ratio": 2.6842105263157894,
   "title": [
    "Two-Track Question and Answer",
    "双轨录音驱动一问一答"
   ],
   "desc": [
    "A woman leans over a photograph and turns to ask where it was taken. Her companion answers as he studies the print.",
    "女子凑近端详一张照片，转头问身旁的男子是在哪儿拍的。男子看着照片回答了她。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/HSA04.jpg",
   "file": "media/HSA04.mp4",
   "family": "TA2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "seconds": 7.614,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      22,
      70,
      98,
      81,
      71,
      52,
      53,
      24,
      4,
      4,
      4,
      4,
      4,
      62,
      97,
      92,
      52,
      66,
      40,
      12,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      47,
      71,
      95,
      100,
      81,
      64,
      53,
      28,
      18,
      8,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA04-a1.wav",
     "role": "speech",
     "speakerSide": "left",
     "gain": 1.6596
    },
    {
     "num": 2,
     "seconds": 7.614,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      36,
      100,
      79,
      86,
      88,
      62,
      71,
      78,
      40,
      21,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA04-a2.wav",
     "role": "speech",
     "speakerSide": "right",
     "gain": 1.6218
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the synchronized Mandarin speech track of the woman in a cream blouse on the left (S1).\n<Audio 2> is the synchronized Mandarin speech track of the man in a blue shirt on the right (S2).\n\nsummary:\n[audio reuse] A woman spots a familiar photograph and asks a man where it was taken. Keep the exchange in sync with <Audio 1> and <Audio 2>.\n\nretention_analysis:\n<Audio 1>: partially_copy - Copy the first speaker's exact speech, delivery and pauses at their original times.\n<Audio 2>: partially_copy - Copy the second speaker's exact speech, delivery and pauses at their original times.\n\ndetailed_description:\nA sunlit photography archive has oak drawers, old prints and a broad north window.\n[Shot 1] A fixed medium close two-shot frames two adults from slightly above a slanted display of photographs. Both faces are clear in three-quarter view. On the left, a woman with a dark bob and cream blouse bends toward a small black-and-white print near the bottom edge. At 00:00.620 the woman (S1) begins in the light, curious voice of <Audio 1>, <d>[Chinese] 这张照片，</d> then pauses with lips together. At 00:01.920 the woman (S1) looks up at her companion and asks, <d>[Chinese] 这是哪儿啊？</d> At her right the man in a blue shirt studies the picture for a moment. From 00:04.100 to 00:04.980 the man (S2) answers in the calm lower voice of <Audio 2>, <d>[Chinese] 那儿是在美国。</d> He closes his mouth. At 00:05.840 the woman (S1) nods once and gives the prolonged, soft acknowledgement from <Audio 1>, <d>[Chinese] 嗯。</d> Her lips stay gently together for the hum. They turn back to the print. Each listener keeps their mouth closed during the other person’s words.\n\noverall_soundscape:\nUse <Audio 1> and <Audio 2> at the original levels with the original silences between turns. No other voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这张照片，",
    "这是哪儿啊？",
    "那儿是在美国。",
    "嗯。"
   ],
   "order": 175,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 1.5136
  },
  {
   "id": "HSA01",
   "ratio": 2.6842105263157894,
   "title": [
    "First-Frame Animation with Mixed Audio",
    "首帧与混合音轨驱动生成"
   ],
   "desc": [
    "A woman crosses a sunlit apartment. A metallic rattle brings her to a stop by the doorway.",
    "女子穿过洒满阳光的公寓。听到门闩响，她在门边停下脚步。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/HSA01.jpg",
   "file": "media/HSA01.mp4",
   "family": "RA2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/HSA01-i1.webp",
     "role": "first"
    },
    {
     "num": 1,
     "seconds": 7.573,
     "wave": [
      89,
      81,
      79,
      76,
      72,
      63,
      63,
      53,
      59,
      53,
      52,
      59,
      57,
      50,
      57,
      74,
      100,
      82,
      66,
      59,
      57,
      49,
      46,
      46,
      49,
      55,
      54,
      58,
      52,
      47,
      46,
      51,
      49,
      48,
      51,
      59,
      63,
      59,
      65,
      66,
      61,
      55,
      57,
      53,
      51,
      51,
      51,
      50,
      50,
      46,
      42,
      39,
      41,
      41,
      38,
      35,
      35,
      32,
      33,
      30,
      31,
      29,
      28,
      31,
      35,
      37,
      34,
      36,
      30,
      28,
      36,
      27
     ],
     "kind": "audio",
     "src": "inputs/HSA01-a1.wav",
     "role": "full",
     "gain": 1.5311
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the exact first frame of [Shot 1] at 0.00 seconds.\n<Subject 1> is the young woman in profile with a dark high ponytail, small earring and ribbed taupe turtleneck in <Picture 1>.\n<Audio 1> is the complete synchronized soundtrack, including the footsteps, latch and instrumental music.\n\nsummary:\n[keyframe completion + audio reuse] For the target video, <Picture 1> (from [Shot 1]) is fully referenced at 0.00 seconds. <Subject 1> approaches a doorway and stops when the latch rattles. Reuse <Audio 1> in full.\n\nretention_analysis:\n<Picture 1> ([Shot 1] first frame): fully_preserved - Begin on the exact composition, light, furniture and pose in <Picture 1>.\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her facial features, ponytail, earring and knit sweater throughout.\n<Audio 1>: fully_copy - Reuse the complete soundtrack 1:1 from its first sample, preserving the mix, timing and silences. Add no further audio.\n\ndetailed_description:\nA single wide live-action shot uses warm, slanting window light and soft shadows.\n[Shot 1] The shot begins from <Picture 1>. At the left of the frame <Subject 1>, in the thick folded collar, looks to the right. Beyond the glass partition are a round dining table, chairs, a woven lamp and sunlit curtains. She listens with closed lips. As the first distinct footfalls in <Audio 1> sound, she takes measured steps to the right. The camera glides with her at shoulder height. Her ponytail sways with each step and the table recedes behind her. She slows as she nears the pale doorframe. On the short metallic rattle near 00:06.900 she stops, draws her chin back and fixes her eyes on the door just beyond the right edge. Hold on the small rise of her brows. She remains silent and alone.\n\noverall_soundscape:\nUse the soft fabric sounds, footfalls and final latch noise already in <Audio 1>. Keep the quiet tail intact.\n\nnon_diegetic_music:\nRetain only the sparse piano notes and sustained orchestral tones already in <Audio 1>.",
   "lines": [],
   "order": 176,
   "people": 1,
   "scene": "",
   "gain": 1.9275
  },
  {
   "id": "HSA05",
   "ratio": 2.6842105263157894,
   "title": [
    "Speaker Turns from Two Recordings",
    "双轨录音控制发言顺序"
   ],
   "desc": [
    "An apprentice asks if he can start. He repeats one word in his rush, and the potter answers with a nod and a quiet “可以”.",
    "学徒一着急，连说了两次“可以”。身旁的师傅轻轻点头，也答了声“可以”。"
   ],
   "type": "audio",
   "groups": [
    "sound"
   ],
   "poster": "posters/HSA05.jpg",
   "file": "media/HSA05.mp4",
   "family": "TA2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "seconds": 8.255,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      53,
      84,
      93,
      100,
      87,
      65,
      76,
      91,
      65,
      33,
      17,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA05-a1.wav",
     "role": "speech",
     "speakerSide": "left",
     "gain": 0.5754
    },
    {
     "num": 2,
     "seconds": 8.255,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      76,
      100,
      46,
      8,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/HSA05-a2.wav",
     "role": "speech",
     "speakerSide": "right",
     "gain": 1.0593
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the synchronized Mandarin speech track of the young man in a denim apron on the left (S1).\n<Audio 2> is the synchronized Mandarin speech track of the woman in a saffron work shirt on the right (S2).\n\nsummary:\n[audio reuse] A new apprentice checks with the potter before starting work at a wheel. Keep the exchange in sync with <Audio 1> and <Audio 2>.\n\nretention_analysis:\n<Audio 1>: partially_copy - Copy the first speaker's exact speech, delivery and pauses at their original times.\n<Audio 2>: partially_copy - Copy the second speaker's exact speech, delivery and pauses at their original times.\n\ndetailed_description:\nSoft skylight picks out the ochre pots and clay dust in a busy-looking ceramics studio.\n[Shot 1] In a locked chest-up two-shot, a young man in a denim apron sits at left beside a woman in a saffron work shirt at right. A mound of wet clay rests on a wheel at the lower edge. Their faces share the same plane of focus. He glances from the clay to her, takes a breath and leans forward. From 00:01.580 to 00:02.640 the young man (S1) asks in the hesitant, quick voice of <Audio 1>, <d>[Chinese] 我可以可以开始工作了吗？</d> His mouth shapes both repetitions and closes. From 00:02.880 to 00:03.180 the woman (S2) gives the short encouraging reply in <Audio 2>, <d>[Chinese] 可以。</d> She closes her lips and nods. He relaxes his shoulders. They lower their eyes to the clay. The wheel begins turning slowly below them, the wet surface catching a moving stripe of sunlight. Hold both silent faces as she watches him prepare. Each listener keeps their mouth closed during the other person’s words.\n\noverall_soundscape:\nUse <Audio 1> and <Audio 2> at the original levels with the original silences between turns. No other voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我可以可以开始工作了吗？",
    "可以。"
   ],
   "order": 177,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4898
  },
  {
   "id": "SVA05",
   "ratio": 2.4,
   "title": [
    "Replace File with Ledger",
    "卷宗换成账本"
   ],
   "desc": [
    "The courier sets a red ledger on the desk. Its cover springs up, then settles as he pulls his hand away.",
    "送件人把一本红色账本拍在桌上。封面弹起又落下，他随即收回手。"
   ],
   "type": "audio",
   "groups": [
    "variations"
   ],
   "poster": "posters/SVA05.jpg",
   "file": "media/SVA05.mp4",
   "family": "TA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "seconds": 6.002,
     "wave": [
      31,
      35,
      37,
      36,
      29,
      29,
      32,
      40,
      34,
      30,
      30,
      33,
      34,
      27,
      34,
      38,
      36,
      35,
      31,
      36,
      32,
      32,
      34,
      31,
      33,
      45,
      34,
      49,
      31,
      32,
      27,
      31,
      27,
      28,
      31,
      31,
      23,
      25,
      24,
      27,
      28,
      26,
      27,
      23,
      29,
      26,
      28,
      32,
      55,
      54,
      44,
      41,
      54,
      100,
      46,
      37,
      40,
      33,
      39,
      33,
      31,
      29,
      29,
      21,
      16,
      16,
      17,
      17,
      20,
      14,
      12,
      13
     ],
     "kind": "audio",
     "src": "inputs/SVA05-a1.wav",
     "role": "sfx",
     "gain": 1.5136
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the sequence of footsteps, loose paper and the final heavy slap on the table.\n\nsummary:\n[audio reuse] A courier in a navy linen coat places a red clothbound ledger on a dimly lit wooden table. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A courier in a navy linen coat places a red clothbound ledger on a dimly lit wooden table. The fixed low camera looks across the empty desk toward a passage. The courier advances from the passage in time with the first dry footsteps from <Audio 1>. A heavy red ledger hangs from his right hand. His dark sleeve enters the light, the loose pages rustle and he drops the book flat in the foreground on the loud impact near 4.6 seconds. His fingers withdraw and the red ledger stays on the surface.\n\noverall_soundscape:\nUse the recorded steps, shuffle of paper and final sharp impact of <Audio 1>. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 178,
   "people": 1,
   "variation": {
    "base": "Z04",
    "cn": "两版沿用同一条音效。A 的卷宗换成了 B 的红账本，约 4.5 秒封面随重响落下。桌上的其他摆设也有变化。",
    "en": "The same thump accompanies a folder in A and a red ledger in B. Watch the cover settle at 4.5 seconds. The desk props also change.",
    "dimension": "object",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.9498
  },
  {
   "id": "SVA02",
   "ratio": 1.875,
   "title": [
    "Change the Left Voice",
    "换左侧音色"
   ],
   "desc": [
    "In the courtyard, the woman answers in a new voice. The man’s voice sample and both speakers’ words stay the same.",
    "院子里，女子换了声线回答。男方的音色参考和两人的对白保持不变。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/SVA02.jpg",
   "file": "media/SVA02.mp4",
   "family": "Video + voices",
   "seconds": 12.25,
   "refs": [
    {
     "num": 1,
     "still": "inputs/SVA02-v1.jpg",
     "kind": "video",
     "src": "inputs/SVA02-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 3.32,
     "wave": [
      85,
      85,
      74,
      81,
      76,
      68,
      39,
      55,
      57,
      74,
      62,
      56,
      43,
      72,
      74,
      66,
      63,
      61,
      56,
      36,
      28,
      68,
      73,
      70,
      46,
      29,
      17,
      15,
      15,
      13,
      12,
      12,
      12,
      11,
      10,
      10,
      10,
      34,
      84,
      89,
      90,
      82,
      75,
      78,
      76,
      72,
      71,
      59,
      44,
      19,
      22,
      51,
      85,
      81,
      74,
      64,
      47,
      48,
      100,
      94,
      58,
      53,
      65,
      73,
      36,
      49,
      51,
      70,
      71,
      68,
      57,
      54
     ],
     "kind": "audio",
     "src": "inputs/SVA02-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.861
    },
    {
     "num": 2,
     "seconds": 9.04,
     "wave": [
      61,
      88,
      60,
      62,
      69,
      54,
      25,
      4,
      4,
      4,
      39,
      97,
      87,
      100,
      89,
      86,
      68,
      70,
      75,
      66,
      67,
      80,
      68,
      72,
      73,
      88,
      60,
      40,
      37,
      10,
      4,
      11,
      9,
      4,
      4,
      40,
      89,
      93,
      68,
      67,
      79,
      89,
      65,
      87,
      61,
      52,
      67,
      94,
      50,
      33,
      16,
      4,
      19,
      64,
      69,
      57,
      52,
      67,
      74,
      75,
      47,
      86,
      79,
      72,
      65,
      39,
      40,
      76,
      78,
      44,
      41,
      15
     ],
     "kind": "audio",
     "src": "inputs/SVA02-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.2589
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the 30-year-old woman with shoulder-length blonde hair in a neat bun, a soft round face with light freckles, and a white medical scrub top, replacing the young man in the light grey collared work jacket on the left in <Video 1>.\n<Subject 2> is the 55-year-old man with thick grey curly hair, a full beard, a rugged square jaw, and a navy blue casual flannel shirt, replacing the older man in the dark olive-green button-up jacket on the right in <Video 1>.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S2); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The scene depicts a conversation in a traditional courtyard between <Subject 1> and <Subject 2>, where <Subject 2> explains he was checking if the other was sleeping, and <Subject 1> responds that she cannot sleep because of a pet named Abi.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the blonde woman in white scrubs is fully preserved.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the target appearance of the bearded man in a navy flannel shirt is fully preserved.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure and timing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic cinematic scene with muted, natural lighting in a traditional courtyard.\n[Shot 1] The scene opens in a courtyard with a white tiled wall and a wooden window frame on the right. <Subject 2>, the 55-year-old man with thick grey curly hair, a full beard, and a navy blue flannel shirt, stands on the right side of the frame, facing left. <Subject 1>, the 30-year-old woman with blonde hair in a neat bun and a white medical scrub top, stands on the left, facing right. <Subject 2> (S1), using the voice timbre of <Audio 2>, begins speaking, gesturing with his hands as he explains, <d>[Chinese] 不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.</d> From 0.00 to 8.36 seconds. He maintains a conversational posture, looking at <Subject 1>. <Subject 1> listens, her expression neutral. At 9.00 seconds, <Subject 1> (S2), using the voice timbre of <Audio 1>, responds, <d>[Chinese] 哎呀我倒是想睡啊放不下阿比.</d> From 9.00 to 11.55 seconds. She holds a white bowl in her hands, looking down at it briefly before looking back at <Subject 2>. The video ends at 12.25 seconds with both subjects holding their final positions in the courtyard.\n\noverall_soundscape:\nQuiet outdoor courtyard room tone with minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.",
    "哎呀我倒是想睡啊放不下阿比."
   ],
   "order": 179,
   "people": 2,
   "variation": {
    "base": "B503",
    "cn": "输入只换了左侧女子的音色参考。从第 9 秒对听，她的声音更亮，说“放不下阿比”前的停顿也更短。",
    "en": "Only the woman’s voice sample changes. Listen at 9 seconds for her brighter voice and shorter pause before “放不下阿比”.",
    "dimension": "voice",
    "changedRefs": [
     1
    ]
   },
   "scene": "",
   "gain": 0.507
  },
  {
   "id": "TVA01",
   "ratio": 2.5833333333333335,
   "title": [
    "Raspier Male Voice",
    "换沙哑男声"
   ],
   "desc": [
    "The librarian asks why the star came home so early. The woman beside him listens in silence.",
    "馆员问大明星为什么这么早回家，身旁的女子一直听着。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/TVA01.jpg",
   "file": "media/TVA01.mp4",
   "family": "Video + voices",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/TVA01-v1.jpg",
     "kind": "video",
     "src": "inputs/TVA01-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 8.16,
     "wave": [
      84,
      74,
      63,
      41,
      15,
      4,
      4,
      4,
      4,
      4,
      10,
      85,
      91,
      98,
      76,
      74,
      41,
      82,
      74,
      41,
      76,
      75,
      68,
      60,
      45,
      28,
      12,
      4,
      4,
      4,
      4,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      33,
      100,
      73,
      68,
      86,
      93,
      87,
      70,
      69,
      61,
      88,
      36,
      45,
      14,
      4,
      4,
      4,
      71,
      95,
      51,
      69,
      78,
      88,
      71,
      78,
      67,
      64,
      52,
      61,
      64,
      42,
      45,
      19,
      4
     ],
     "kind": "audio",
     "src": "inputs/TVA01-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.6026
    },
    {
     "num": 2,
     "seconds": 2.52,
     "wave": [
      19,
      26,
      60,
      75,
      76,
      49,
      42,
      50,
      51,
      49,
      38,
      33,
      35,
      65,
      61,
      46,
      70,
      35,
      30,
      86,
      81,
      71,
      37,
      33,
      45,
      59,
      71,
      72,
      53,
      39,
      32,
      26,
      26,
      31,
      33,
      30,
      66,
      75,
      68,
      64,
      58,
      72,
      70,
      83,
      87,
      84,
      95,
      100,
      91,
      79,
      88,
      80,
      72,
      62,
      57,
      64,
      73,
      39,
      40,
      35,
      83,
      77,
      8,
      15,
      20,
      16,
      15,
      21,
      26,
      29,
      55,
      86
     ],
     "kind": "audio",
     "src": "inputs/TVA01-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 0.4842
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the middle-aged woman with short grey hair and a beige trench coat, replacing the young man on the left in <Video 1> who wears glasses and a dark navy jacket with a shoulder strap.\n<Subject 2> is the older male librarian with a white beard, glasses, and a tweed blazer, replacing the young man on the right in <Video 1> who wears a blue bomber jacket over a black t-shirt.\n<Video 1> is the source video for the target video edit.\n<Audio 1> is the available voice-timbre reference for <Subject 1>, who has no scheduled speech in this clip.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. <Subject 1> and <Subject 2> replace the two young men in the source video, preserving the original outdoor setting, camera movement, and dialogue timing. <Audio 2> provides the voice timbre for the speaking replacement character. <Audio 1> is available for <Subject 1> but is not used because that subject has no spoken line.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the middle-aged woman's short grey hair and beige trench coat are retained in place of the source person.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the older male librarian's white beard, glasses, and tweed blazer are retained in place of the source person.\n<Video 1> (source video structure and scene): fully_preserved - the original outdoor setting, camera movement, and temporal structure are retained.\n<Audio 1>: reference - supplied for <Subject 1> but not used in this clip because the subject remains silent.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic outdoor scene with natural daylight and a shallow depth of field.\n[Shot 1] The scene opens in a park-like outdoor environment with green trees and bushes in the background. <Subject 1>, the middle-aged woman with short grey hair and a beige trench coat, stands on the left side of the frame, replacing the young man in the dark navy jacket. <Subject 2>, the older male librarian with a white beard, glasses, and a tweed blazer, stands on the right side of the frame, replacing the young man in the blue bomber jacket. The camera remains static, capturing both subjects from the waist up. At 00:01.640, <Subject 2> (S1) begins speaking, using the voice timbre referenced from <Audio 2>, and says, <d>[Chinese] 大明星不是在拍戏吗他这么早回家干嘛.</d> <Subject 1>, listens attentively, her expression neutral, while <Subject 2> maintains a conversational posture with his arms crossed. The dialogue concludes at 00:03.960, and both subjects remain in their positions until the end of the video.\n\noverall_soundscape:\nQuiet outdoor ambience with faint background noise from the park environment continues throughout the video.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "大明星不是在拍戏吗他这么早回家干嘛."
   ],
   "order": 181,
   "people": 2,
   "variation": {
    "base": "B493",
    "cn": "输入只换了馆员的音色参考。第二版嗓音更沙哑，最后的“回家干嘛”收得更快。",
    "en": "Only the librarian’s voice sample changes. Listen for the rasp in B and the quicker finish on “回家干嘛”.",
    "dimension": "voice",
    "changedRefs": [
     2
    ]
   },
   "scene": "",
   "gain": 0.4677
  },
  {
   "id": "CPL07",
   "ratio": 2.4,
   "title": [
    "Mandarin to English",
    "普通话改为英语"
   ],
   "desc": [
    "In a field tent, two surveyors discuss a river crossing in English. The man points out a bridge to the north.",
    "两位测绘员在帐篷里用英语商量怎么过河，男方说北边有座桥。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL07.jpg",
   "file": "media/CPL07.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A still, warmly lit live-action two-shot shows two adult surveyors inside a field tent. A woman (S1) with a short black bob and a khaki jacket stands on the left. A man (S2) with a gray mustache and a faded blue shirt stands on the right. A large contour map lies low across the foreground, beneath their faces. Canvas seams and a hanging lamp frame the background.\n\nThe woman lifts her chin from the map and asks in a clear, concerned English voice, <d>[English] Can we get across?</d> Her mouth closes. She watches the man silently. After a short pause he looks up and answers in a calm, gravelly English voice, <d>[English] There's a bridge up north.</d> He closes his lips and shifts his gaze toward the left edge of the map. She follows his gaze.\n\noverall_soundscape:\nThe canvas roof rustles softly in a breeze. Quiet paper movement under two clear, separate voices.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Can we get across?",
    "There's a bridge up north."
   ],
   "order": 183,
   "people": 2,
   "variation": {
    "base": "W07",
    "cn": "测绘员从普通话改说英语。仍是左边的女子先问，右边的男子回答，两人的长相也有变化。",
    "en": "The surveyors switch from Mandarin to English. The woman still asks first and the man answers. Their faces also change.",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.9724
  },
  {
   "id": "CPL01",
   "ratio": 2.4,
   "title": [
    "New Bookshop Dialogue",
    "改为留书台词"
   ],
   "desc": [
    "The bookseller offers to set the book aside until tomorrow.",
    "店主答应把书留好，客人明天再来取也行。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL01.jpg",
   "file": "media/CPL01.mp4",
   "family": "TA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "seconds": 2.96,
     "wave": [
      15,
      46,
      83,
      95,
      55,
      43,
      51,
      87,
      94,
      97,
      99,
      100,
      95,
      92,
      90,
      77,
      72,
      75,
      67,
      68,
      76,
      68,
      65,
      56,
      53,
      40,
      35,
      21,
      19,
      18,
      16,
      13,
      10,
      11,
      10,
      7,
      11,
      6,
      4,
      13,
      37,
      60,
      62,
      74,
      76,
      84,
      88,
      66,
      71,
      72,
      71,
      58,
      53,
      18,
      26,
      44,
      43,
      53,
      68,
      68,
      66,
      58,
      39,
      38,
      31,
      17,
      13,
      12,
      5,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/CPL01-a1.wav",
     "role": "voice",
     "gain": 1.1092
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre sample for the bookshop owner (S1).\n\nsummary:\n[audio reference] The bookshop owner speaks a new line in the voice of <Audio 1>. \n\nretention_analysis:\n<Audio 1>: reference - use the speaker’s vocal timbre and delivery to say the new words in the shot description. The sample is for voice identity only.\n\ndetailed_description:\n[Shot 1] In a quiet bookshop, the woman in her thirties wears a thin cream scarf over her dark jacket. Warm light catches the edge of her glasses. A steady head-and-shoulders shot shows her facing just left of the lens. She looks up from the counter and addresses the last customer in a warm, matter-of-fact tone. With a clear view of the lips, the speaker (S1) says in the timbre of <Audio 1>, <d>[Chinese] 书我留着，您明天再来拿也行。</d> She closes her lips and gives a little smile.\n\noverall_soundscape:\nLow room tone, with a soft brush of paper before she speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "书我留着，您明天再来拿也行。"
   ],
   "order": 184,
   "people": 1,
   "variation": {
    "base": "Z17",
    "cn": "音色参考保持不变。店主从“门口的灯还亮着呢”改说“书我留着，您明天再来拿也行”。注意句间轻轻的换气。",
    "en": "With the same voice sample, the bookseller now offers to hold a book until tomorrow. Listen for the soft breath between phrases.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3802
  },
  {
   "id": "CPL06",
   "ratio": 2.4,
   "title": [
    "Ask About the Engine",
    "改问引擎状况"
   ],
   "desc": [
    "The captain asks, “How’s the engine?” Her copilot replies, “Purring, ma’am.” The propeller grows louder.",
    "女机长问起引擎，副驾驶答道，“运转得很顺，机长。”随即，螺旋桨声渐强。"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL06.jpg",
   "file": "media/CPL06.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A locked, wide-format medium close-up frames two adult airship pilots facing forward in a timber cabin. On the left a Black woman (S1) wears a navy uniform with gold shoulder stripes. On the right a man (S2) with a sandy beard wears a tan flight jacket. Their faces are lit by the broad windows, with a pale cloud bank and brass gauges behind them.\n\nHe glances toward her without speaking. She asks in a steady American English voice, <d>[English] How's the engine?</d> She closes her mouth and waits. He turns slightly toward her and replies in an eager, lower male voice, <d>[English] Purring, ma'am.</d> His lips press together on the first syllable and close after the answer. Both face forward as the clouds outside begin sliding down past the windows.\n\noverall_soundscape:\nAn even engine hum, two cleanly separated voices, and a gentle increase in propeller noise after the reply.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "How's the engine?",
    "Purring, ma'am."
   ],
   "order": 185,
   "people": 2,
   "variation": {
    "base": "W09",
    "cn": "机长从问起飞准备改为问引擎状况。听副驾驶简短地接话，“Purring, ma’am.”",
    "en": "The pilots switch from a preflight exchange to an engine check. Listen for the copilot’s quick reply, “Purring, ma’am.”",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.1878
  },
  {
   "id": "CPV08",
   "ratio": 1.7916666666666667,
   "title": [
    "Weaving Workshop Setting",
    "换成织坊"
   ],
   "desc": [
    "A woman pauses over her fabric and looks up to the right. Sunlight filters through rows of red and turquoise silk.",
    "日光穿过成排的红绸和青丝。女子停下手中的活，抬头望向右上方。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV08.jpg",
   "file": "media/CPV08.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV08-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPV08-v1.jpg",
     "kind": "video",
     "src": "inputs/CPV08-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with dark hair pinned high and a tan patterned robe with a high collar from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Use the weaving workshop described below for the setting.\n\nsummary:\n[reference generation] A woman pauses over her work when she hears a noise behind her. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performer in a sunlit weaving workshop.\n\ndetailed_description:\nLive-action medium shot between the two wooden uprights of a loom. Daylight pours through tall paper windows on the right, lighting the pale plank floor. Long strips of crimson and turquoise silk hang behind the loom in neat rows. A basket of spools rests against the back wall.\n[Shot 1] <Subject 1>, a woman with dark hair pinned high and a tan patterned robe with a high collar, is in the center. Kneeling between the posts, she reaches low toward frame right and returns to her task. At about 00:02.100 a floorboard creaks. Her head and shoulders turn sharply toward the upper right. Keep her alert side glance in profile for a moment. She then lowers her chin, eyes returning to her hands before the end. The camera stays still and her mouth stays closed. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA quiet wooden interior, cloth sliding across a knee and a short wood creak just before the head turn.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 186,
   "people": 1,
   "variation": {
    "base": "Y07",
    "cn": "两版使用同一张人像和同一段表演。木屋换成了明亮的织坊，留意女子抬眼和低头的时机。",
    "en": "The same portrait and performance move from a dim cabin to a sunlit workshop. Watch when she looks up and when she returns to the fabric.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 1.6596
  },
  {
   "id": "CPL08",
   "ratio": 2.4,
   "title": [
    "Change the Color in the Reply",
    "改回答中的颜色"
   ],
   "desc": [
    "The older tailor asks which color to use. His colleague keeps her eyes on the workbench and chooses dark green.",
    "老师傅问该配什么颜色，年轻裁缝低头答道，“墨绿，耐看！”"
   ],
   "type": "text",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL08.jpg",
   "file": "media/CPL08.mp4",
   "family": "T2VA",
   "seconds": 5.167,
   "refs": [],
   "prompt": "integrated_multimodal_description:\n[Shot 1] A steady cinematic medium close-up frames two adult Chinese tailors side by side in a sunlit sewing room. The older man (S1) on the left wears a dark cotton vest and oval glasses. The young woman (S2) on the right has cropped hair and a red measuring tape around her neck. Tall shelves of colorful thread spools are softly blurred behind them. Their hands stay below the frame.\n\nThey look down at the workbench. The man raises his eyes and asks in a mellow, measured Mandarin voice, <d>[Chinese] 配什么颜色？</d> He closes his lips and waits. After a quiet beat she meets his eyes and answers in a bright, decisive female voice, <d>[Chinese] 墨绿，耐看！</d> She opens her mouth clearly on the last word, then closes her lips. He nods in agreement. Each listener keeps a relaxed, closed mouth while the other speaks.\n\noverall_soundscape:\nA sewing machine slows to a stop at the beginning. The two voices are close and distinct in the quiet shop.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "配什么颜色？",
    "墨绿，耐看！"
   ],
   "order": 187,
   "people": 2,
   "variation": {
    "base": "W01",
    "cn": "老师傅两次都问“配什么颜色？”右侧女子的回答从“红的，漂亮！”改成了“墨绿，耐看！”",
    "en": "The man on the left asks the same question in both clips. Listen to the woman on the right change her answer from red to dark green.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.2786
  },
  {
   "id": "CPM13",
   "ratio": 2.0,
   "title": [
    "Replace the Left Portrait",
    "更换左侧人像"
   ],
   "desc": [
    "A man in a plaid suit takes a gold envelope from a woman in pink. She looks up as he studies it.",
    "格纹西装男子接过金色信封，低头细看。粉衣女子松开手，抬眼望向他。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM13.jpg",
   "file": "media/CPM13.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM13-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPM13-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPM13-v1.jpg",
     "kind": "video",
     "src": "inputs/CPM13-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/CPM13-v2.jpg",
     "kind": "video",
     "src": "inputs/CPM13-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with short swept-back hair, a light plaid suit, white shirt and dark tie in <Picture 1>. His posture and reach follow <Video 1>.\n<Subject 2> is the woman with long brown hair, drop earrings and a pink lace blouse with a pointed collar in <Picture 2>. Her gestures follow <Video 2>.\n<Video 1> is the silent pose sequence for the person on screen left.\n<Video 2> is the synchronized silent pose sequence for the person on screen right.\n\nsummary:\n[reference generation] <Subject 2> hands a gold envelope to <Subject 1> in a theatre foyer. Their movements follow <Video 2> and <Video 1> respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain his face, tie and plaid lapels as he accepts the invitation on the left.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep her hair, earrings and lace collar visible on the right as she offers the card.\n<Video 1> (left pose sequence): fully_preserved - keep the left figure’s position, joint trajectories and pauses throughout the shot.\n<Video 2> (right pose sequence): fully_preserved - keep the right figure’s position and movement on the same clock as <Video 1>.\n\ndetailed_description:\nAmber sconces cast small pools of light over dark red velvet and polished brass. The actors and the card stay in sharp focus.\n[Shot 1] A fixed eye-level medium two-shot frames <Subject 1> on the left facing right and <Subject 2> on the right facing left, with clear space between them at waist level. A burgundy curtain hangs behind them. The man from <Picture 1> rests his hands together and watches the woman from <Picture 2> look down at a flat, matte gold envelope held between her hands. At 00:01.500 she extends it horizontally toward him along the arm path in <Video 2>. He drops his gaze and leans in, reaching with the hand nearer the envelope as in <Video 1>. Near 00:02.700 the stiff paper flexes with a dry flick as his fingers close around the free edge. She releases it and lowers her hands. He draws the envelope inward and studies it while she looks up at him. Hold the quiet final pose through the end of the 4.46-second shot.\n\noverall_soundscape:\nA hushed indoor ambience surrounds one close paper rustle at the handoff. Both people remain silent.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 188,
   "people": 2,
   "variation": {
    "base": "R01",
    "cn": "左侧深灰西装青年换成了穿浅色格纹西装的男子。两版用相同的两条骨架控制递信和接信，右侧女子的参考图也保持不变。",
    "en": "Only the man’s portrait and description change. Watch his hands as he takes the envelope, first in a gray jacket, then in a plaid suit.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "",
   "gain": 5.0119
  },
  {
   "id": "CPM16",
   "ratio": 2.4,
   "title": [
    "Seascape Outside the Train",
    "窗外换成海面"
   ],
   "desc": [
    "Sunlight crosses a passenger’s face as the train clears the rock wall. White sails appear on the open sea.",
    "阳光掠过乘客的脸。火车驶出岩壁，窗外海面上出现几片白帆。"
   ],
   "type": "audio",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM16.jpg",
   "file": "media/CPM16.mp4",
   "family": "TA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "seconds": 5.728,
     "wave": [
      69,
      73,
      70,
      72,
      75,
      72,
      80,
      79,
      42,
      65,
      42,
      39,
      42,
      37,
      33,
      38,
      37,
      32,
      53,
      66,
      52,
      41,
      39,
      44,
      36,
      55,
      43,
      52,
      74,
      70,
      57,
      63,
      66,
      57,
      63,
      60,
      74,
      80,
      89,
      93,
      79,
      86,
      78,
      72,
      64,
      73,
      100,
      94,
      99,
      98,
      91,
      84,
      81,
      83,
      83,
      81,
      86,
      82,
      85,
      90,
      80,
      67,
      77,
      90,
      86,
      90,
      99,
      80,
      83,
      88,
      81,
      92
     ],
     "kind": "audio",
     "src": "inputs/CPM16-a1.wav",
     "role": "sfx",
     "gain": 1.6032
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the metallic vibration and rush of wheels inside the railway carriage.\n\nsummary:\n[audio reuse] A young woman in a faded blue jacket sits next to the open window of a moving train. The timing of the recorded sounds comes from <Audio 1>.\n\nretention_analysis:\n<Audio 1>: fully_copy - keep this recorded layer at its original time and preserve the pauses, duration and character of the sound.\n\ndetailed_description:\n[Shot 1] A young woman in a faded blue jacket sits next to the open window of a moving train. The camera is bolted to the interior wall in a medium side view. Late afternoon light alternates with shadow across her face. The steel frame trembles lightly with the initial clatter in <Audio 1>. A dark rock wall glides across the window. As the rolling sound builds again in the second half, the wall gives way to a broad blue sea dotted with distant white sails. Loose hair streams behind her and she turns her eyes to the horizon. She remains silent.\n\noverall_soundscape:\nThe low rush and rhythmic wheel noise in <Audio 1> are heard from inside the carriage.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 189,
   "people": 1,
   "variation": {
    "base": "Z03",
    "cn": "两版沿用同一段车轮声。岩壁掠过，A 露出绿色山谷，B 露出海面和白帆。",
    "en": "Both clips use the same recording of train wheels. The rocks give way to a green valley in A and a stretch of open sea in B.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 1.4962
  },
  {
   "id": "CPL05b",
   "ratio": 2.1052631578947367,
   "title": [
    "Ask About a Wish",
    "改问是否许愿"
   ],
   "desc": [
    "As a meteor crosses the sky, she asks if he made a wish. He pauses, then says he did but won’t tell her what it was.",
    "流星划过夜空，女子问他有没有许愿。男子停了片刻，答道“许了，不能说”。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL05b.jpg",
   "file": "media/CPL05b.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPL05b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPL05b-i2.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a gold embroidered robe with a wide floral collar and a pink flower in her dark headpiece in <Picture 1>.\n<Subject 2> is the man with a slender mustache, a tall ribbed gold-trimmed court hat and a dark purple brocade robe in <Picture 2>.\n\nsummary:\n[reference generation] <Subject 1> and <Subject 2> watch a meteor pass above a palace terrace. Their appearances come from <Picture 1> and <Picture 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Her facial features, floral headpiece and golden embroidered robe follow <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - His face, slender mustache, tall court hat and purple brocade collar follow <Picture 2> throughout the shot.\n\ndetailed_description:\nA richly colored historical night scene places warm lantern light against a deep indigo sky.\n[Shot 1] The camera looks slightly upward across a carved stone balustrade. <Subject 1> stands at the left in her embroidered golden robe. <Subject 2> stands to her right in deep purple, his tall court hat fully inside the frame. Both are framed from the upper chest up at the same distance from the lens. Warm light from two low lanterns illuminates their eyes, mouths and the gold thread of their collars. The dark silhouette of a tiled roof occupies the far right edge behind them. A clear band of sky remains above and between their heads. A few dim stars are visible in the blue.\n\nA single bright streak crosses the open patch of sky from upper left to lower right, thinning rapidly to a point and fading. The woman’s eyes follow it. She glances toward the man, her face still in three-quarter view. <Subject 1> (S1) asks in a quick, delighted voice, <d>[Chinese] 你许愿了吗？</d> Her mouth opens distinctly and she finishes on a rising note. He keeps his lips closed, eyes still raised, while she speaks. There is a beat of silence. The man turns his eyes toward her. <Subject 2> (S2) answers in a mellow lower voice, <d>[Chinese] 许了，不能说。</d> He pauses briefly after the first phrase. She listens with a quiet, closed smile.\n\nBoth voices have stopped by the fifth second. They turn their eyes back to the sky together, their chins lifting only slightly. The flower in her hair trembles in the breeze. The camera holds the two illuminated faces under the now still patch of stars for the final moment.\n\noverall_soundscape:\nQuiet night insects and a gentle wind through the roof tiles are audible in the open air.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你许愿了吗？",
    "许了，不能说。"
   ],
   "order": 190,
   "people": 2,
   "variation": {
    "base": "C16b",
    "cn": "流星划过时，女子改问对方有没有许愿。留意男子回答前更长的停顿。",
    "en": "She asks if he made a wish as the meteor passes. Listen for the longer pause before his reply.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.5559
  },
  {
   "id": "CPV09",
   "ratio": 2.0454545454545454,
   "title": [
    "Cut to a Close-Up",
    "增加金杯特写"
   ],
   "desc": [
    "As footsteps approach, the camera cuts to the gold cup in the elder’s hand, then back to the two men.",
    "脚步声渐近，镜头切到长者手里的金杯，再切回两人的侧脸。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV09.jpg",
   "file": "media/CPV09.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV09-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPV09-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 3) aligns with the 5.62-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a dim, warm profile two-shot opens on <Picture 1>. A young man in an ivory robe leans in from the left toward a gray-bearded elder holding a small golden cup at the right. Both fall still when slow footsteps approach off camera. The young man looks sideways toward the doorway.\n[Shot 2] At 00:01.600, the camera cuts to a tight close-up of the small gold cup in the elder’s hand. A narrow strip of amber light glints on its rim. The elder lowers his wrist slightly, maintaining a firm grip. The footsteps stop.\n[Shot 3] At 00:03.100, the camera cuts back to the original profile two-shot. The young man lowers his gaze and bends closer to examine the cup. The elder watches him. The younger man’s fingers rise at the bottom of the frame and stop just short of the cup. Hold the intimate gap between their faces and the exact cup position shown in <Picture 2>.\n\noverall_soundscape:\nHollow footsteps outside the room, a pause, then soft fabric sliding against a sleeve. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 191,
   "people": 2,
   "variation": {
    "base": "X06",
    "cn": "两版共用首尾帧。A 保持双人侧面镜头，B 约 1.6 秒切到金杯特写，约 3.1 秒切回两人侧面。",
    "en": "Both clips use the same first and last frames as inputs. A holds the two-shot. B cuts to the cup at 1.6 seconds and back to the two men at 3.1 seconds.",
    "dimension": "camera",
    "changedRefs": []
   },
   "scene": "",
   "gain": 12.5893
  },
  {
   "id": "CPL11b",
   "ratio": 2.125,
   "title": [
    "Mandarin to English",
    "普通话改为英语"
   ],
   "desc": [
    "The official calls for the steward in English, lowers his clasped hands and orders him to open the grain stores.",
    "老臣用英语呼唤管事，放低拱着的双手，命他立即开仓。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL11b.jpg",
   "file": "media/CPL11b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPL11b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 3.16,
     "wave": [
      32,
      79,
      95,
      90,
      66,
      100,
      95,
      89,
      31,
      72,
      93,
      77,
      61,
      85,
      77,
      39,
      45,
      69,
      71,
      71,
      49,
      63,
      78,
      84,
      88,
      58,
      64,
      65,
      79,
      80,
      84,
      84,
      77,
      71,
      62,
      46,
      25,
      18,
      5,
      4,
      48,
      85,
      84,
      71,
      46,
      53,
      50,
      18,
      31,
      49,
      90,
      73,
      67,
      62,
      56,
      65,
      70,
      69,
      78,
      45,
      30,
      25,
      26,
      29,
      34,
      49,
      55,
      40,
      36,
      63,
      31,
      16
     ],
     "kind": "audio",
     "src": "inputs/CPL11b-a1.wav",
     "role": "voice",
     "gain": 1.3646
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly official with gray hair, a dark ceremonial crown and a richly patterned black robe. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] An elderly official orders the granaries opened. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nClear daylight strikes rows of golden grain sacks in the open doors of a timber granary.\n[Shot 1] An eye-level chest-up shot centers <Subject 1> from <Picture 1>. His hands are clasped inside the patterned sleeves at chest height. The sacks and a red timber doorway remain softly focused behind him. He lifts his head and fixes his eyes on an unseen attendant beside the camera. At about 0.6 seconds, <Subject 1> (S1) calls in the mature, resonant male voice timbre referenced from <Audio 1>, <d>[English] Steward!</d> He presses his lips together as his hands lower slightly. From about 1.9 to 4.8 seconds, <Subject 1> (S1) delivers the order in the same strong voice, <d>[English] Open the grain stores. Do it now!</d> His mouth opens widely on the command, then closes after the final syllable. The camera remains still as he holds a resolute expression. A faint breeze stirs the edges of his sleeves.\n\noverall_soundscape:\nA soft outdoor breeze and a faint rustle from the sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "Steward!",
    "Open the grain stores. Do it now!"
   ],
   "order": 192,
   "people": 1,
   "variation": {
    "base": "V08b",
    "cn": "两版共用同一张人像和同一段中文音色参考。先听“来人！”和“Steward!”，再比较“今天就办！”和“Do it now!”的重音。",
    "en": "Both clips use the same portrait and Mandarin voice sample. Listen to the call for the steward in Mandarin and English, then compare the emphasis on “今天就办！” and “Do it now!”",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.302
  },
  {
   "id": "CPV05",
   "ratio": 0.5476190476190477,
   "title": [
    "Recast the Dancer",
    "更换舞者"
   ],
   "desc": [
    "A silver-haired dancer in a sapphire dress turns on the wooden floor. Her red scarf swings out behind her as she turns back.",
    "银发女子穿着宝蓝色长裙，在木地板上转身。她转回来时，红丝巾向身后飘起。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV05.jpg",
   "file": "media/CPV05.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/CPV05-v1.jpg",
     "kind": "video",
     "src": "inputs/CPV05-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an older woman with a sleek silver bob, a sapphire blue calf-length dress, a red silk scarf and dark leather shoes. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A woman pivots between two profiles and smiles. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nFrame the performer from head to toe against the green wall. The door remains at frame right and a warm wall sconce lights the herringbone floor.\n[Shot 1] <Subject 1>, an older woman with a sleek silver bob, a sapphire blue calf-length dress, a red silk scarf and dark leather shoes, is in the center. She begins in profile facing right. As one hand sweeps outward she pivots on the polished floor, facing the camera at 00:01.600. She continues toward the opposite profile around 00:02.600, her smile spreading. Her feet turn back toward the right, her hands returning to waist height. The scarf gently trails each turn. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA dry scuff of leather against wood on each pivot, a swish of fabric and quiet room tone. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 193,
   "people": 1,
   "variation": {
    "base": "Y10",
    "cn": "两版沿用同一段转身动作。短卷发和米白套装换成银色短发和宝蓝长裙，回身时红丝巾向身后飘得更远。",
    "en": "The same turn guides both dancers. Watch the red scarf swing behind the silver-haired woman as she turns back in the blue dress.",
    "dimension": "identity",
    "changedRefs": []
   },
   "scene": "original",
   "gain": 12.5893
  },
  {
   "id": "CPV06",
   "ratio": 1.826086956521739,
   "title": [
    "Peaks to Autumn Forest",
    "雪峰换成秋林"
   ],
   "desc": [
    "As the cable car rises out of the fog, a hillside of red and orange trees comes into view. The woman turns to the window.",
    "缆车穿出雾层，窗外的山坡铺满红橙相间的秋叶。红衣女子转头看向窗外。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV06.jpg",
   "file": "media/CPV06.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV06-i1.webp",
     "role": "portrait",
     "portraitPreview": true,
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPV06-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the brown-haired woman in a bright red quilted jacket over a white shirt in <Picture 1>.\n<Subject 2> is the short-haired man in a dark blue zip-up fleece with sunglasses resting on his head in <Picture 2>.\n\nsummary:\n[reference generation] Two travelers ride a cable car out of the fog. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the brown-haired woman in a bright red quilted jacket over a white shirt from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the short-haired man in a dark blue zip-up fleece with sunglasses resting on his head from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A steady chest-up two-shot inside a glass cable car places <Subject 1> at the left, <Subject 2> on the right. The windows behind them are filled with pearly fog. As the car rises, the fog drops below the windows to reveal rolling hills covered in vivid red and orange maple trees under a clear blue sky. Sunlight spreads over their faces. She turns toward the view with widening eyes. He follows her gaze, leans slightly toward the glass and smiles. The vertical window posts and the sunglasses stay steady.\n\noverall_soundscape:\nA soft, continuous cable whir, a muted rumble from the track and wind around the cabin. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 194,
   "people": 2,
   "variation": {
    "base": "X19",
    "cn": "两张人像保持不变。雾散后，A 中露出雪峰，B 中露出秋林。B 中的男子直到结尾才抬眼。",
    "en": "The two portraits stay the same. Watch the fog clear to reveal snowy peaks in A and an autumn forest in B. The man looks up much later in B.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.6839
  },
  {
   "id": "CPV07",
   "ratio": 2.1904761904761907,
   "title": [
    "Raise a Hand to Listen",
    "改为抬手细听"
   ],
   "desc": [
    "At the sound of a chime, the woman turns to the right and cups a hand behind her ear. She lowers it and settles back into the sofa.",
    "铃声响起，女子向画面右侧转头，抬手拢在右耳后细听。随后她放下手，靠回沙发。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV07.jpg",
   "file": "media/CPV07.mp4",
   "family": "R2VA",
   "seconds": 7.292,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV07-i1.webp",
     "role": "first"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPV07-i2.webp",
     "role": "last"
    }
   ],
   "prompt": "How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 6.71-second mark of the target video.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a steady medium close-up begins in <Picture 1>. A woman with short, carefully curled dark hair and a patterned scarf sits on a dark leather sofa in a cool blue sitting room. Her expression is solemn, her eyes lifted to the right. A single chime rings offscreen. She straightens and turns a little further toward the right. Her right hand rises into view on the left of the frame and cups the air behind her right ear. She holds that listening pose for a moment with her face clearly visible. Her hand drops back into her lap, her shoulders relax and she sinks back into the leather. Her eyes soften and a small closed smile appears. The shot arrives at <Picture 2>, matching the angle of her face, folds of the scarf and position against the sofa. The lamp beside the window stays fixed.\n\noverall_soundscape:\nOne clear door chime with a short room echo, a soft creak of leather as she settles, and quiet indoor ambience. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 195,
   "people": 1,
   "variation": {
    "base": "X05",
    "cn": "首尾参考图相同。第一版中她探身细听，第二版则抬起右手拢在耳后。",
    "en": "Both clips use the same first and last frames. When the chime sounds, she leans forward in A and cups her right hand behind her ear in B.",
    "dimension": "action",
    "changedRefs": []
   },
   "scene": "",
   "gain": 2.1135
  },
  {
   "id": "CPL09",
   "ratio": 2.0833333333333335,
   "title": [
    "Change the Second Reply",
    "改右侧男子回答"
   ],
   "desc": [
    "The man on the left asks why Feng got no votes. His friend says he persuaded two more people to vote for Feng.",
    "左边的男子纳闷，怎么一张选票都没有？身旁的朋友说，自己还帮峰哥拉了两票。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL09.jpg",
   "file": "media/CPL09.mp4",
   "family": "RV2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPL09-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/CPL09-v1.jpg",
     "kind": "video",
     "src": "inputs/CPL09-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young East Asian man on the left, whose whole-person appearance is defined by <Picture 1>; his visual performance is provided by the left performer in <Video 1>.\n<Subject 2> is the second young man on the right, with short dark hair and wearing a white lab coat over a green shirt; his visual performance is provided by the right performer in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video reproduces <Video 1>'s side-by-side two-shot composition and performance timeline with <Subject 1> on the left and <Subject 2> on the right in a colorful indoor room. <Subject 1> questions why his vote for Feng-ge produced no ballots while <Subject 2> agrees and echoes his confusion. <Picture 1> supplies <Subject 1>'s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the second man's short dark hair, white lab coat over a green shirt, and right-side position are retained throughout the shot.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video is live-action, cinematic, with cool blue and purple ambient lighting against a colorful painted wall background.\n[Shot 1] The camera holds a static medium close-up, reproducing <Video 1>'s side-by-side composition and continuous pacing. The frame places <Subject 1> on the left and <Subject 2> on the right, both shown from the chest up before a colorful painted wall with yellow, blue, red, and teal panels and a dark shuttered panel behind them. The cool light falls across their faces and shirt collars while the background remains softly out of focus. <Subject 1>, whose appearance follows <Picture 1>, grips the strap over his shoulder at chest height. <Subject 2>, the second young man, wears a white lab coat over a green shirt and stands close beside him. Both bodies remain oriented mostly forward, and the only large movements are head turns and facial changes. At the opening, <Subject 1> faces slightly toward the right side of the frame, his brow furrowed and mouth open, while <Subject 2> faces forward and slightly upward with his lips pressed together. <Subject 1> (S1) says, <d>[Chinese] 有点奇怪哎,我明明投的是峰哥.</d> As he speaks, <Subject 2> turns his head toward <Subject 1>, keeping his mouth closed and listening. <Subject 1> presses his lips together, glances away, and then continues, <Subject 1> (S1): <d>[Chinese] 怎么一张选票都没有呢?</d> <Subject 2> (S2) responds, <d>[Chinese] 不对啊。</d> His head remains turned toward <Subject 1>, and his expression echoes the same puzzlement. <Subject 1> turns his head to the right to face him with his lips pursed and brow still drawn, while <Subject 2> (S2) continues, <d>[Chinese] 我还拉了两票！</d> The black strap and his gripping hand remain in place throughout the exchange, and the background colors and shuttered panel remain fixed behind them. The two men then settle into a brief silence, their gazes meeting across the small space between them as the static framing holds.\n\noverall_soundscape:\nQuiet indoor room ambience with a faint, low-level environmental hum and subtle room tone; no prominent physical or environmental sound effects.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "有点奇怪哎,我明明投的是峰哥.",
    "怎么一张选票都没有呢?",
    "不对啊。",
    "我还拉了两票！"
   ],
   "order": 196,
   "people": 2,
   "variation": {
    "base": "B154",
    "cn": "左侧的问题不变。留意五秒后右侧男子的回答，从自己也投了峰哥，改成“我还拉了两票！”",
    "en": "The question stays the same. Listen to the man on the right after five seconds. In A he says he voted for Feng too. In B he says he got Feng two more votes.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.2851
  },
  {
   "id": "CPL10b",
   "ratio": 2.0416666666666665,
   "title": [
    "Mandarin to English",
    "普通话改为英语"
   ],
   "desc": [
    "The potter studies the blue glaze, looks up at his apprentice and tells him to let the kiln cool before opening it.",
    "陶匠端详蓝釉，抬眼叮嘱徒弟，等火退了再开窑。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL10b.jpg",
   "file": "media/CPL10b.mp4",
   "family": "RA2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPL10b-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 2.02,
     "wave": [
      4,
      4,
      6,
      52,
      100,
      92,
      87,
      71,
      40,
      39,
      61,
      70,
      57,
      38,
      41,
      46,
      71,
      84,
      47,
      37,
      44,
      57,
      50,
      36,
      27,
      27,
      27,
      25,
      16,
      10,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      12,
      55,
      79,
      94,
      67,
      59,
      74,
      66,
      68,
      43,
      39,
      44,
      70,
      68,
      49,
      44,
      39,
      35,
      33,
      31,
      27,
      32,
      28,
      19,
      11,
      5
     ],
     "kind": "audio",
     "src": "inputs/CPL10b-a1.wav",
     "role": "voice",
     "gain": 1.0715
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man in a high-collared black tunic with a shaved forehead, a fine moustache and a small goatee. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] A potter studies a blue-glazed bowl and gives an instruction about the kiln. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nThe warm glow of a kiln meets soft blue daylight in a live-action period setting.\n[Shot 1] A steady chest-up shot frames <Subject 1> from <Picture 1> nearly front-on in a ceramics workshop. An orange kiln opening glows over his left shoulder. Rows of pale bisque jars fall out of focus behind him. The rim of a cobalt bowl is visible at the bottom of the frame, well below his chin. He examines the glaze in silence, then raises his eyes toward an apprentice just beside the lens. From about 1.0 to 3.2 seconds, <Subject 1> (S1) says in the low, resonant male timbre referenced from <Audio 1>, <d>[English] That blue is deeper than last time.</d> He closes his lips, weighs the color for a moment and gives a small nod. From about 4.3 to 6.9 seconds, <Subject 1> (S1) continues in the same measured voice, <d>[English] Let it cool, then open it.</d> His mouth opens clearly on the stressed words and closes at the end. The camera holds on his satisfied expression. A soft fire crackle remains behind his voice.\n\noverall_soundscape:\nA low fire crackles softly in the workshop.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "That blue is deeper than last time.",
    "Let it cool, then open it."
   ],
   "order": 197,
   "people": 1,
   "variation": {
    "base": "V01b",
    "cn": "两版共用陶匠人像和中文音色参考。对听“等火退了，再开窑”和“Let it cool, then open it”，留意陶匠的声线和句中停顿。",
    "en": "Both clips use the same portrait and Mandarin voice sample. Listen for the potter’s low voice as he switches from Mandarin to English and tells his apprentice when to open the kiln.",
    "dimension": "language",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.5821
  },
  {
   "id": "CPV04",
   "ratio": 1.826086956521739,
   "title": [
    "Lantern-Lit Setting",
    "换成灯下场景"
   ],
   "desc": [
    "Under rows of red lanterns, a masked man carries a bowl of tea toward the woman waiting by a pillar.",
    "成排红灯笼下，戴银色面具的青衣男子端着一碗茶，走向柱旁等候的粉衣女子。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV04.jpg",
   "file": "media/CPV04.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV04-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPV04-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPV04-v1.jpg",
     "kind": "video",
     "src": "inputs/CPV04-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman in a flowing pale pink robe with her hair pinned up from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a man with his hair in a topknot, a long teal robe and a broad dark belt from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A host walks toward a guest with a bowl of tea. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nLive-action period scene inside a timber teahouse at night. Rows of glowing red lanterns hang high above the action. A carved wooden post stands on the left. Dark lattice screens line the back wall, and pools of warm light reflect in the polished floorboards. A tea table occupies the center. The camera pulls back slowly and drifts right.\n[Shot 1] <Subject 1>, a woman in a flowing pale pink robe with her hair pinned up, is on the left. <Subject 2>, a man with his hair in a topknot, a long teal robe and a broad dark belt, is on the right. The woman stands near a post at frame left, a hand near her face as she watches the man. Starting behind the table on the right, he takes measured steps diagonally toward the left foreground. A shallow wooden tray supporting one tea bowl stays level at his waist. His robe sways with each step. He draws alongside the table near 00:04.700 and looks at his guest. She remains in place. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nSoft steps on the wooden floor, the brush of the robe and faint bubbling from a kettle. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 198,
   "people": 2,
   "variation": {
    "base": "Y14",
    "cn": "两张人像和表演参考保持不变。看青衣男子如何端着茶盘走到桌旁，背景从湖畔茶亭换成了红灯笼下的茶楼。",
    "en": "The portraits and the performance stay the same. Follow the tea tray past the table, first beside a lake, then under red lanterns.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "new",
   "gain": 11.6145
  },
  {
   "id": "CPV03",
   "ratio": 2.1904761904761907,
   "title": [
    "Switch Who Stands Up",
    "改为女方起身"
   ],
   "desc": [
    "Thunder rolls. The woman rises beside the red handbag and turns to the window. The man stays on the sofa.",
    "雷声响起，女子从红色手袋旁起身看向窗外，男子留在沙发上。"
   ],
   "type": "key",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV03.jpg",
   "file": "media/CPV03.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPV03-i1.webp",
     "role": "first"
    }
   ],
   "prompt": "For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.\n\nintegrated_multimodal_description:\n[Shot 1] Live-action, a steady wide living-room shot begins exactly on <Picture 1>. On the left a woman with wavy blonde hair in a pale green dress sits beside a red handbag. A man in a burgundy shirt sits opposite on a black sofa. The tall window behind her looks onto bright foliage. At the low roll of thunder they both turn toward the glass. A gust sends a broad ripple through the leaves outside and lifts the sheer curtain at the edge of the window. The woman leans forward and plants her feet on the floor. She rises to her full height beside the red handbag and turns to face the glass, her green skirt falling straight as she stands. The man stays seated on the right, watching her from the black sofa. The white lamp, table and red bag stay in their original positions.\n\noverall_soundscape:\nA distant, low peal of thunder, a soft rush of wind and a brief leather creak as the woman stands. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 199,
   "people": 2,
   "variation": {
    "base": "X10",
    "cn": "两版用同一张首帧图。雷声过后，A 中是男子起身，B 中换成女子起身，男子留在沙发上。",
    "en": "Both clips open on the same frame. Watch who stands up after the thunder. In A it’s the man, in B it’s the woman.",
    "dimension": "action",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.3236
  },
  {
   "id": "CPM08b",
   "ratio": 2.125,
   "title": [
    "Replace the Official’s Portrait",
    "更换官员人像"
   ],
   "desc": [
    "An official in a blue brocade robe lowers his clasped hands and orders the grain released that day.",
    "蓝袍官员放下拱着的双手，交代当日开仓放粮。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM08b.jpg",
   "file": "media/CPM08b.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM08b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 3.16,
     "wave": [
      32,
      79,
      95,
      90,
      66,
      100,
      95,
      89,
      31,
      72,
      93,
      77,
      61,
      85,
      77,
      39,
      45,
      69,
      71,
      71,
      49,
      63,
      78,
      84,
      88,
      58,
      64,
      65,
      79,
      80,
      84,
      84,
      77,
      71,
      62,
      46,
      25,
      18,
      5,
      4,
      48,
      85,
      84,
      71,
      46,
      53,
      50,
      18,
      31,
      49,
      90,
      73,
      67,
      62,
      56,
      65,
      70,
      69,
      78,
      45,
      30,
      25,
      26,
      29,
      34,
      49,
      55,
      40,
      36,
      63,
      31,
      16
     ],
     "kind": "audio",
     "src": "inputs/CPM08b-a1.wav",
     "role": "voice",
     "gain": 1.3646
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the middle-aged official with a dark topknot, a moustache, a short goatee and a blue robe with gold embroidery. Use <Picture 1> for the appearance of this person.\n<Audio 1> is a voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] A middle-aged official orders the granaries opened. <Picture 1> supplies the appearance of <Subject 1>. <Audio 1> guides the voice timbre of <Subject 1> (S1).\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the facial features, hairstyle and clothing of the person in <Picture 1>.\n<Audio 1>: reference - Use the vocal timbre of <Audio 1> for <Subject 1> (S1). Generate fresh speech for the scripted lines without copying the reference recording or its words.\n\ndetailed_description:\nClear daylight strikes rows of golden grain sacks in the open doors of a timber granary.\n[Shot 1] An eye-level chest-up shot centers <Subject 1> from <Picture 1>. His hands are clasped inside the patterned sleeves at chest height. The sacks and a red timber doorway remain softly focused behind him. He lifts his head and fixes his eyes on an unseen attendant beside the camera. At about 0.6 seconds, <Subject 1> (S1) calls in the mature, resonant male voice timbre referenced from <Audio 1>, <d>[Chinese] 来人！</d> He presses his lips together as his hands lower slightly. From about 1.9 to 4.8 seconds, <Subject 1> (S1) delivers the order in the same strong voice, <d>[Chinese] 开仓放粮，今天就办！</d> His mouth opens widely on the command, then closes after the final syllable. The camera remains still as he holds a resolute expression. A faint breeze stirs the edges of his sleeves.\n\noverall_soundscape:\nA soft outdoor breeze and a faint rustle from the sleeves.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "来人！",
    "开仓放粮，今天就办！"
   ],
   "order": 200,
   "people": 1,
   "variation": {
    "base": "V08b",
    "cn": "黑袍老臣换成了蓝袍中年官员。两版沿用同一段音色参考和开仓命令，第二版的声音稍亮。",
    "en": "The older official in black gives way to a younger man in blue. Both use the same voice sample and give the same order. The second voice sounds a little brighter.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "",
   "gain": 0.5559
  },
  {
   "id": "CPL04",
   "ratio": 1.875,
   "title": [
    "New Reply from the Man",
    "改男方回答"
   ],
   "desc": [
    "The man gestures toward the window as he explains why he didn’t knock. The woman lifts a basin and tells him she’s worried about Abi.",
    "男子指了指窗户，解释自己为什么没敲门。女子端起脸盆，说她放不下阿比。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPL04.jpg",
   "file": "media/CPL04.mp4",
   "family": "Video + voices",
   "seconds": 12.25,
   "refs": [
    {
     "num": 1,
     "still": "inputs/CPL04-v1.jpg",
     "kind": "video",
     "src": "inputs/CPL04-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 7.28,
     "wave": [
      78,
      70,
      100,
      77,
      8,
      4,
      13,
      13,
      8,
      4,
      67,
      80,
      91,
      86,
      70,
      68,
      64,
      87,
      80,
      92,
      70,
      85,
      93,
      89,
      78,
      67,
      82,
      41,
      4,
      4,
      15,
      21,
      13,
      5,
      36,
      88,
      89,
      73,
      77,
      88,
      89,
      85,
      90,
      74,
      57,
      78,
      63,
      68,
      81,
      26,
      4,
      4,
      4,
      85,
      93,
      76,
      70,
      68,
      91,
      89,
      75,
      77,
      74,
      96,
      76,
      81,
      73,
      89,
      54,
      80,
      54,
      4
     ],
     "kind": "audio",
     "src": "inputs/CPL04-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.7586
    },
    {
     "num": 2,
     "seconds": 9.04,
     "wave": [
      61,
      88,
      60,
      62,
      69,
      54,
      25,
      4,
      4,
      4,
      39,
      97,
      87,
      100,
      89,
      86,
      68,
      70,
      75,
      66,
      67,
      80,
      68,
      72,
      73,
      88,
      60,
      40,
      37,
      10,
      4,
      11,
      9,
      4,
      4,
      40,
      89,
      93,
      68,
      67,
      79,
      89,
      65,
      87,
      61,
      52,
      67,
      94,
      50,
      33,
      16,
      4,
      19,
      64,
      69,
      57,
      52,
      67,
      74,
      75,
      47,
      86,
      79,
      72,
      65,
      39,
      40,
      76,
      78,
      44,
      41,
      15
     ],
     "kind": "audio",
     "src": "inputs/CPL04-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.2589
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the 30-year-old woman with shoulder-length blonde hair in a neat bun, a soft round face with light freckles, and a white medical scrub top, replacing the young man in the light grey collared work jacket on the left in <Video 1>.\n<Subject 2> is the 55-year-old man with thick grey curly hair, a full beard, a rugged square jaw, and a navy blue casual flannel shirt, replacing the older man in the dark olive-green button-up jacket on the right in <Video 1>.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S2); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The scene depicts a conversation in a traditional courtyard between <Subject 1> and <Subject 2>, where <Subject 2> explains he was checking if the other was sleeping, and <Subject 1> responds that she cannot sleep because of a pet named Abi.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the blonde woman in white scrubs is fully preserved.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the target appearance of the bearded man in a navy flannel shirt is fully preserved.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure and timing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic cinematic scene with muted, natural lighting in a traditional courtyard.\n[Shot 1] The scene opens in a courtyard with a white tiled wall and a wooden window frame on the right. <Subject 2>, the 55-year-old man with thick grey curly hair, a full beard, and a navy blue flannel shirt, stands on the right side of the frame, facing left. <Subject 1>, the 30-year-old woman with blonde hair in a neat bun and a white medical scrub top, stands on the left, facing right. <Subject 2> (S1), using the voice timbre of <Audio 2>, begins speaking, gesturing with his hands as he explains, <d>[Chinese] 不是，哎，我怕敲门把你吵醒了。我就隔着窗户往里看一眼，你要是睡着了我就走了。</d> From 0.00 to 8.36 seconds. He maintains a conversational posture, looking at <Subject 1>. <Subject 1> listens, her expression neutral. At 9.00 seconds, <Subject 1> (S2), using the voice timbre of <Audio 1>, responds, <d>[Chinese] 哎呀我倒是想睡啊放不下阿比.</d> From 9.00 to 11.55 seconds. She holds a white bowl in her hands, looking down at it briefly before looking back at <Subject 2>. The video ends at 12.25 seconds with both subjects holding their final positions in the courtyard.\n\noverall_soundscape:\nQuiet outdoor courtyard room tone with minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不是，哎，我怕敲门把你吵醒了。我就隔着窗户往里看一眼，你要是睡着了我就走了。",
    "哎呀我倒是想睡啊放不下阿比."
   ],
   "order": 201,
   "people": 2,
   "variation": {
    "base": "B503",
    "cn": "右侧男子改口说怕敲门吵醒她。左侧女子仍然回答自己放不下阿比，第二版中间的停顿更短。",
    "en": "The man on the right now says he was afraid a knock would wake her. The woman gives the same reply about Abi, with a shorter pause in B.",
    "dimension": "line",
    "changedRefs": []
   },
   "scene": "",
   "gain": 0.4416
  },
  {
   "id": "CPM05",
   "ratio": 1.7916666666666667,
   "title": [
    "New Portrait in Red",
    "换红衣女子人像"
   ],
   "desc": [
    "A woman in a burgundy robe pauses at a soft knock. She glances up toward the window, then returns to her work.",
    "一声闷响传来，酒红长袍的女子抬眼望向窗边，片刻后又低下头。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM05.jpg",
   "file": "media/CPM05.mp4",
   "family": "RV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM05-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPM05-v1.jpg",
     "kind": "video",
     "src": "inputs/CPM05-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman with a tall dark bun and a burgundy brocade robe with a dark standing collar from <Picture 1>. Follow the performer in the center in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A woman pauses over her work when she hears a noise behind her. <Picture 1> supplies the new appearance. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer in the center in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nLive-action medium shot through two dim wooden posts. The lamp at the left rear casts amber reflections on the floorboards. Through the window on the right the night looks blue. Preserve the layout of the illustrated room in realistic wood and glass.\n[Shot 1] <Subject 1>, a woman with a tall dark bun and a burgundy brocade robe with a dark standing collar, is in the center. Kneeling between the posts, she reaches low toward frame right and returns to her task. At about 00:02.100 a floorboard creaks. Her head and shoulders turn sharply toward the upper right. Keep her alert side glance in profile for a moment. She then lowers her chin, eyes returning to her hands before the end. The camera stays still and her mouth stays closed. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nA quiet wooden interior, cloth sliding across a knee and a short wood creak just before the head turn.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 202,
   "people": 1,
   "variation": {
    "base": "Y07",
    "cn": "浅褐纹袍的女子换成了高髻红衣的女子。对照同一段动画，看两人何时停下手里的活，抬眼望向窗边。",
    "en": "The woman in burgundy replaces the woman in tan. Watch how both glance up in time with the animated character.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "original",
   "gain": 1.349
  },
  {
   "id": "CPM06",
   "ratio": 1.826086956521739,
   "title": [
    "Replace the Guest’s Portrait",
    "更换客人人像"
   ],
   "desc": [
    "A woman in a russet robe holds a hand to her lips as a masked man approaches with a bowl of tea.",
    "红衣女子把手抵在唇边，看着戴面具的男子端茶走来。"
   ],
   "type": "transfer",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM06.jpg",
   "file": "media/CPM06.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM06-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPM06-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPM06-v1.jpg",
     "kind": "video",
     "src": "inputs/CPM06-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a woman in a russet silk robe with a cream collar, a gold hair ornament and long earrings from <Picture 1>. Follow the performer on the left in <Video 1> for movement.\n<Subject 2> is a man with his hair in a topknot, a long teal robe and a broad dark belt from <Picture 2>. Follow the performer on the right in <Video 1> for movement.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action.\n\nsummary:\n[reference generation] A host walks toward a guest with a bowl of tea. <Picture 1> and <Picture 2> supply the new appearances. <Video 1> guides the performance and camerawork.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 1> throughout. Transfer the poses and timing of the performer on the left in <Video 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Match the facial features, hair and clothing from <Picture 2> throughout. Transfer the poses and timing of the performer on the right in <Video 1>.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Place the performance in the new setting below.\n\ndetailed_description:\nLive-action period scene in a lakeside tea pavilion. The view through open wooden arches reveals a misty lake and willows. A tea table occupies the center. The camera pulls back slowly and drifts right.\n[Shot 1] <Subject 1>, a woman in a russet silk robe with a cream collar, a gold hair ornament and long earrings, is on the left. <Subject 2>, a man with his hair in a topknot, a long teal robe and a broad dark belt, is on the right. The woman stands near a post at frame left, a hand near her face as she watches the man. Starting behind the table on the right, he takes measured steps diagonally toward the left foreground. A shallow wooden tray supporting one tea bowl stays level at his waist. His robe sways with each step. He draws alongside the table near 00:04.700 and looks at his guest. She remains in place. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nSoft steps on the pavilion floor, the brush of the robe and faint bubbling from a kettle. Neither person speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 203,
   "people": 2,
   "variation": {
    "base": "Y14",
    "cn": "粉衣客人换成了戴长耳坠的红衣女子。两版共用右侧男子的人像和端茶表演，桌上的茶具有所不同。",
    "en": "The guest in pale pink is replaced by a woman in russet silk. The host follows the same path with his tray. Notice how the table setting changes.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "new",
   "gain": 4.8417
  },
  {
   "id": "CPV11",
   "ratio": 0.5476190476190477,
   "title": [
    "Recast with a Text Prompt",
    "用文字更换人物"
   ],
   "desc": [
    "An older man in an orange shirt smiles at the camera, tilts his head and turns his palms up in a shrug.",
    "橙衫老人对着镜头微笑，歪了歪头，耸肩摊开双手。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPV11.jpg",
   "file": "media/CPV11.mp4",
   "family": "TV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "still": "inputs/CPV11-v1.jpg",
     "kind": "video",
     "src": "inputs/CPV11-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is an elderly clean-shaven man with short silver curls, a bright orange shirt with rolled sleeves and dark trousers. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A man smiles, rocks gently and turns both palms upward. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nWarm light filters through the bedroom curtains. The bed stays on the left and a dresser with a round mirror on the right. A steady vertical camera frames him from the thighs up.\n[Shot 1] <Subject 1>, an elderly clean-shaven man with short silver curls, a bright orange shirt with rolled sleeves and dark trousers, is in the center. He slides one open hand across the front of his shirt as the other rests near his thigh. He rocks to the opposite side and inclines his head with a smile. Around 00:02.800 both hands drop. He brings them forward with open palms, alternating small upward turns of his wrists. His eyebrows lift in a silent shrug as he looks into the lens. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nCloth brushing under his palm and muted room tone with a trace of air at the window. He makes no spoken sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 204,
   "people": 1,
   "variation": {
    "base": "Y28",
    "cn": "只改提示词里的人物描述。对照深蓝衬衫的胡须男子和橙衫银发老人，留意两人歪头、翻掌的节奏。",
    "en": "Only the character description changes. Compare the head tilts and open palms of the bearded man in navy and the silver-haired man in orange.",
    "dimension": "identity",
    "changedRefs": []
   },
   "scene": "original",
   "gain": 12.5893
  },
  {
   "id": "CPM10",
   "ratio": 1.826086956521739,
   "title": [
    "Replace the Right Portrait",
    "更换右侧人像"
   ],
   "desc": [
    "A woman with a short black bob looks up as a ray passes over the glass tunnel. She turns to the right to follow its tail.",
    "短发女子仰头望向玻璃穹顶。鳐鱼掠过，她转向右侧，目光追着鱼尾。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM10.jpg",
   "file": "media/CPM10.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM10-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPM10-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with short dark hair in a pale gray V-neck top in <Picture 1>.\n<Subject 2> is the woman with a chin-length black bob, straight bangs and a black V-neck blouse in <Picture 2>.\n\nsummary:\n[reference generation] A large ray glides overhead in an aquarium tunnel. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the young man with short dark hair in a pale gray V-neck top from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the woman with a chin-length black bob, straight bangs and a black V-neck blouse from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A low-angle medium two-shot inside an ocean-blue aquarium tunnel holds <Subject 1> on the left and <Subject 2> at the right. Rippling light plays gently across their faces. A wide dark ray drifts from the upper left to the upper right above the curved glass, flexing its two triangular fins in a slow wave. Both visitors tilt their heads up, then turn right to follow the tail as it disappears. Tiny silver fish move behind them. The camera stays level and the two faces remain clear.\n\noverall_soundscape:\nLow filtration machinery, a muted wash of moving water and soft shoe scuffs echoing in the tunnel. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 205,
   "people": 2,
   "variation": {
    "base": "X25",
    "cn": "右侧的卷发女子换成了齐刘海短发女子。第二版两人站得更齐，鳐鱼掠过时仰头的幅度也更大。",
    "en": "The second portrait changes from a woman with long waves to one with a short bob. In B the pair stand side by side and look higher as the ray passes.",
    "dimension": "identity",
    "changedRefs": [
     1
    ]
   },
   "scene": "",
   "gain": 1.5488
  },
  {
   "id": "CPM01",
   "ratio": 2.4,
   "title": [
    "Change the Voice Sample",
    "更换参考音色"
   ],
   "desc": [
    "The bookseller looks up and smiles as she reassures a customer that the light by the door is still on.",
    "店主告诉客人不用着急，门口的灯还亮着。她抬眼看向客人，露出微笑。"
   ],
   "type": "voice",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM01.jpg",
   "file": "media/CPM01.mp4",
   "family": "TA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "seconds": 2.232,
     "wave": [
      4,
      6,
      7,
      8,
      57,
      42,
      88,
      88,
      81,
      76,
      74,
      80,
      74,
      58,
      79,
      53,
      77,
      74,
      64,
      78,
      88,
      82,
      72,
      70,
      53,
      53,
      40,
      44,
      19,
      36,
      50,
      61,
      62,
      64,
      57,
      54,
      52,
      23,
      17,
      11,
      6,
      5,
      14,
      5,
      4,
      4,
      8,
      38,
      71,
      72,
      88,
      90,
      100,
      82,
      71,
      74,
      38,
      27,
      22,
      42,
      64,
      70,
      75,
      63,
      25,
      32,
      25,
      24,
      20,
      15,
      11,
      11
     ],
     "kind": "audio",
     "src": "inputs/CPM01-a1.wav",
     "role": "voice",
     "gain": 1.8197
    }
   ],
   "prompt": "subject_definitions:\n<Audio 1> is the voice-timbre sample for the bookshop owner (S1).\n\nsummary:\n[audio reference] The bookshop owner speaks a new line in the voice of <Audio 1>. \n\nretention_analysis:\n<Audio 1>: reference - use the speaker’s vocal timbre and delivery to say the new words in the shot description. The sample is for voice identity only.\n\ndetailed_description:\n[Shot 1] In a quiet bookshop, the woman in her thirties wears a thin cream scarf over her dark jacket. Warm light catches the edge of her glasses. A steady head-and-shoulders shot shows her facing just left of the lens. She looks up from the counter and addresses the last customer in a warm, matter-of-fact tone. With a clear view of the lips, the speaker (S1) says in the timbre of <Audio 1>, <d>[Chinese] 不用着急，门口的灯还亮着呢。</d> She closes her lips and gives a little smile.\n\noverall_soundscape:\nLow room tone, with a soft brush of paper before she speaks.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不用着急，门口的灯还亮着呢。"
   ],
   "order": 206,
   "people": 1,
   "variation": {
    "base": "Z17",
    "cn": "只换音色参考。第一版店主声音柔和、略带气声。第二版声音更高亮，说完“门口的灯”后多停了半拍。",
    "en": "Only the voice sample changes. In A the bookseller speaks softly, with a little breath in her voice. In B her voice is higher and she pauses after “门口的灯”.",
    "dimension": "voice",
    "changedRefs": [
     0
    ]
   },
   "scene": "",
   "gain": 0.4315
  },
  {
   "id": "CPM03",
   "ratio": 2.5833333333333335,
   "title": [
    "Brighter Male Voice",
    "换明亮男声"
   ],
   "desc": [
    "With his arms folded, the librarian asks why the star came home so early. The listener glances away.",
    "馆员抱着双臂，问大明星怎么这么早就回了家。身旁的听者移开目光。"
   ],
   "type": "edit",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM03.jpg",
   "file": "media/CPM03.mp4",
   "family": "Video + voices",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "still": "inputs/CPM03-v1.jpg",
     "kind": "video",
     "src": "inputs/CPM03-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 8.16,
     "wave": [
      84,
      74,
      63,
      41,
      15,
      4,
      4,
      4,
      4,
      4,
      10,
      85,
      91,
      98,
      76,
      74,
      41,
      82,
      74,
      41,
      76,
      75,
      68,
      60,
      45,
      28,
      12,
      4,
      4,
      4,
      4,
      5,
      4,
      4,
      4,
      4,
      4,
      4,
      33,
      100,
      73,
      68,
      86,
      93,
      87,
      70,
      69,
      61,
      88,
      36,
      45,
      14,
      4,
      4,
      4,
      71,
      95,
      51,
      69,
      78,
      88,
      71,
      78,
      67,
      64,
      52,
      61,
      64,
      42,
      45,
      19,
      4
     ],
     "kind": "audio",
     "src": "inputs/CPM03-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.6026
    },
    {
     "num": 2,
     "seconds": 3.38,
     "wave": [
      28,
      39,
      58,
      63,
      56,
      71,
      100,
      86,
      76,
      73,
      65,
      76,
      84,
      57,
      35,
      33,
      38,
      41,
      46,
      39,
      41,
      40,
      30,
      34,
      44,
      46,
      38,
      32,
      43,
      46,
      47,
      48,
      31,
      40,
      70,
      64,
      70,
      68,
      38,
      30,
      35,
      49,
      66,
      55,
      52,
      50,
      47,
      38,
      52,
      56,
      30,
      28,
      36,
      49,
      46,
      49,
      57,
      30,
      26,
      41,
      34,
      34,
      28,
      23,
      42,
      58,
      54,
      54,
      48,
      37,
      30,
      27
     ],
     "kind": "audio",
     "src": "inputs/CPM03-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 0.3802
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the middle-aged woman with short grey hair and a beige trench coat, replacing the young man on the left in <Video 1> who wears glasses and a dark navy jacket with a shoulder strap.\n<Subject 2> is the older male librarian with a white beard, glasses, and a tweed blazer, replacing the young man on the right in <Video 1> who wears a blue bomber jacket over a black t-shirt.\n<Video 1> is the source video for the target video edit.\n<Audio 1> is the available voice-timbre reference for <Subject 1>, who has no scheduled speech in this clip.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. <Subject 1> and <Subject 2> replace the two young men in the source video, preserving the original outdoor setting, camera movement, and dialogue timing. <Audio 2> provides the voice timbre for the speaking replacement character. <Audio 1> is available for <Subject 1> but is not used because that subject has no spoken line.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the middle-aged woman's short grey hair and beige trench coat are retained in place of the source person.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the older male librarian's white beard, glasses, and tweed blazer are retained in place of the source person.\n<Video 1> (source video structure and scene): fully_preserved - the original outdoor setting, camera movement, and temporal structure are retained.\n<Audio 1>: reference - supplied for <Subject 1> but not used in this clip because the subject remains silent.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic outdoor scene with natural daylight and a shallow depth of field.\n[Shot 1] The scene opens in a park-like outdoor environment with green trees and bushes in the background. <Subject 1>, the middle-aged woman with short grey hair and a beige trench coat, stands on the left side of the frame, replacing the young man in the dark navy jacket. <Subject 2>, the older male librarian with a white beard, glasses, and a tweed blazer, stands on the right side of the frame, replacing the young man in the blue bomber jacket. The camera remains static, capturing both subjects from the waist up. At 00:01.640, <Subject 2> (S1) begins speaking, using the voice timbre referenced from <Audio 2>, and says, <d>[Chinese] 大明星不是在拍戏吗他这么早回家干嘛.</d> <Subject 1>, listens attentively, her expression neutral, while <Subject 2> maintains a conversational posture with his arms crossed. The dialogue concludes at 00:03.960, and both subjects remain in their positions until the end of the video.\n\noverall_soundscape:\nQuiet outdoor ambience with faint background noise from the park environment continues throughout the video.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "大明星不是在拍戏吗他这么早回家干嘛."
   ],
   "order": 207,
   "people": 2,
   "variation": {
    "base": "B493",
    "cn": "只换了右侧馆员的音色参考。听“大明星”三个字，声音更高亮，鼻音更明显，最后的“回家干嘛”也收得更快。",
    "en": "Only the librarian’s voice sample changes. Listen for a higher, more nasal sound on “大明星” and a quicker finish on “回家干嘛”.",
    "dimension": "voice",
    "changedRefs": [
     2
    ]
   },
   "scene": "",
   "gain": 0.3715
  },
  {
   "id": "CPM12",
   "ratio": 1.826086956521739,
   "title": [
    "Replace the Stage Partner",
    "更换舞台搭档"
   ],
   "desc": [
    "The man in glasses exchanges a glance with his partner. They turn to the audience, bow and smile as the applause continues.",
    "戴眼镜的男子和搭档对视一眼，转向观众。在持续的掌声中，两人鞠躬，起身微笑。"
   ],
   "type": "image",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM12.jpg",
   "file": "media/CPM12.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM12-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPM12-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with rimless glasses and slicked-back hair wearing a white short-sleeved shirt and a dark striped tie in <Picture 1>.\n<Subject 2> is the woman with a low ponytail wearing a sleeveless yellow dress with a thin dark belt in <Picture 2>.\n\nsummary:\n[reference generation] Two performers share a bow at the edge of the stage. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the man with rimless glasses and slicked-back hair wearing a white short-sleeved shirt and a dark striped tie from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the woman with a low ponytail wearing a sleeveless yellow dress with a thin dark belt from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A steady waist-up frontal shot frames <Subject 1> on the left and <Subject 2> on the right against deep red velvet curtains. A soft pair of warm spotlights illuminates their faces and picks out the yellow dress. As applause rises the two exchange a glance, turn to face the audience and bend forward together in a measured bow. Their arms hang loosely at their sides, with a clear gap between their bodies. They rise together smiling as the applause continues.\n\noverall_soundscape:\nAudience applause grows in a resonant theater, with a faint shuffle of shoes on the stage. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 208,
   "people": 2,
   "variation": {
    "base": "X20",
    "cn": "只换第一张人像和对应描述。格纹西装男子换成了戴眼镜、系条纹领带的演员。右侧黄裙女子仍和搭档一起谢幕，第二版两人更早鞠躬。",
    "en": "Only the first portrait and its description change. The woman in yellow takes a bow with a new partner in glasses and a striped tie. The pair bow sooner in B.",
    "dimension": "identity",
    "changedRefs": [
     0
    ]
   },
   "scene": "",
   "gain": 0.4677
  },
  {
   "id": "CPM14",
   "ratio": 2.0,
   "title": [
    "Conservatory Setting",
    "换成玻璃温室"
   ],
   "desc": [
    "In a sunlit conservatory, a woman in pink holds out a gold envelope. The man takes it and looks down while she watches him.",
    "日光照进玻璃温室。粉衣女子递出金色信封，男子接过低头细看，她抬眼望着他。"
   ],
   "type": "pose",
   "groups": [
    "variations"
   ],
   "poster": "posters/CPM14.jpg",
   "file": "media/CPM14.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/CPM14-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/CPM14-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/CPM14-v1.jpg",
     "kind": "video",
     "src": "inputs/CPM14-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/CPM14-v2.jpg",
     "kind": "video",
     "src": "inputs/CPM14-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with a brown fringe, charcoal blazer and white crew-neck shirt in <Picture 1>. His posture and reach follow <Video 1>.\n<Subject 2> is the woman with long brown hair, drop earrings and a pink lace blouse with a pointed collar in <Picture 2>. Her gestures follow <Video 2>.\n<Video 1> is the silent pose sequence for the person on screen left.\n<Video 2> is the synchronized silent pose sequence for the person on screen right.\n\nsummary:\n[reference generation] <Subject 2> hands a gold envelope to <Subject 1> in a glass conservatory. Their movements follow <Video 2> and <Video 1> respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain his face, fringe and open jacket as he accepts the invitation on the left.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep her hair, earrings and lace collar visible on the right as she offers the card.\n<Video 1> (left pose sequence): fully_preserved - keep the left figure’s position, joint trajectories and pauses throughout the shot.\n<Video 2> (right pose sequence): fully_preserved - keep the right figure’s position and movement on the same clock as <Video 1>.\n\ndetailed_description:\nDaylight streams through the glass ceiling and catches the glossy leaves of tall palms. The actors and the card stay in sharp focus.\n[Shot 1] A fixed eye-level medium two-shot frames <Subject 1> on the left facing right and <Subject 2> on the right facing left, with clear space between them at waist level. Green palms and the thin white frames of the glass walls fill the space behind them. The man from <Picture 1> rests his hands together and watches the woman from <Picture 2> look down at a flat, matte gold envelope held between her hands. At 00:01.500 she extends it horizontally toward him along the arm path in <Video 2>. He drops his gaze and leans in, reaching with the hand nearer the envelope as in <Video 1>. Near 00:02.700 the stiff paper flexes with a dry flick as his fingers close around the free edge. She releases it and lowers her hands. He draws the envelope inward and studies it while she looks up at him. Hold the quiet final pose through the end of the 4.46-second shot.\n\noverall_soundscape:\nA hushed indoor ambience surrounds one close paper rustle at the handoff. Both people remain silent.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 209,
   "people": 2,
   "variation": {
    "base": "R01",
    "cn": "红幕剧院换成了日光下的玻璃温室。两张人像和两条骨架都保持不变，留意男子接稳信封、女子松手的时刻。",
    "en": "The red theatre curtains give way to a sunlit conservatory. Both versions use the same portraits and pose tracks. Watch when the man takes hold of the envelope and the woman lets go.",
    "dimension": "setting",
    "changedRefs": []
   },
   "scene": "",
   "gain": 6.0256
  },
  {
   "id": "VMR09",
   "ratio": 1.8,
   "title": [
    "Voice and Music for a Toast",
    "音色与配乐引导祝酒词"
   ],
   "desc": [
    "A man in a cream suit looks up from the table and proposes a toast to old friends.",
    "穿米色西装的男子抬眼看向同桌的朋友，提议为老友干杯。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMR09.jpg",
   "file": "media/VMR09.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMR09-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      76,
      97,
      90,
      86,
      84,
      90,
      87,
      75,
      66,
      65,
      63,
      86,
      75,
      67,
      65,
      61,
      72,
      93,
      90,
      82,
      87,
      80,
      86,
      87,
      86,
      81,
      85,
      87,
      98,
      97,
      88,
      86,
      84,
      88,
      73,
      72,
      67,
      85,
      87,
      94,
      91,
      84,
      79,
      76,
      83,
      74,
      64,
      62,
      71,
      70,
      100,
      99,
      90,
      85,
      85,
      86,
      85,
      83,
      80,
      87,
      89,
      94,
      94,
      90,
      86,
      83,
      79,
      81,
      71,
      47,
      29,
      22
     ],
     "kind": "audio",
     "src": "inputs/VMR09-a1.wav",
     "role": "music",
     "gain": 0.7762
    },
    {
     "num": 2,
     "seconds": 8.08,
     "wave": [
      83,
      67,
      70,
      41,
      6,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      49,
      100,
      88,
      84,
      76,
      53,
      67,
      46,
      17,
      69,
      84,
      72,
      78,
      85,
      82,
      68,
      45,
      34,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      55,
      88,
      77,
      61,
      76,
      79,
      76,
      55,
      47,
      72,
      42,
      26,
      4,
      4,
      4,
      4,
      68,
      77,
      64,
      47,
      62,
      70,
      56,
      45,
      74,
      58,
      43,
      30,
      47,
      50,
      66,
      43,
      30,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMR09-a2.wav",
     "role": "voice",
     "gain": 1.0471
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the man with swept-back black hair, a trimmed mustache and goatee, a light beige checked suit and a dark dotted tie in <Picture 1>.\n<Audio 1> is an instrumental music reference for the background score.\n<Audio 2> is the voice-timbre sample for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks new Mandarin dialogue in the voice of <Audio 2>. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Audio 1>: reference - Match the rhythm, melody and instrumental color of <Audio 1> in the background music.\n<Audio 2>: reference - Use only the male voice timbre of <Audio 2> for <Subject 1>. Generate the new words in the script. Exclude the sample’s original speech content.\n\ndetailed_description:\n[Shot 1] A steady medium close-up shows <Subject 1> in a softly lit dining room with golden pendant lights and dark walnut paneling behind him. He looks up at an old friend across the table with a slight smile. With the mouth in full view, <Subject 1> (S1) says in the timbre of <Audio 2>, <d>[Chinese] 这一杯，敬咱们的老朋友。</d> He holds his gaze and gives a warm nod.\n\noverall_soundscape:\nQuiet ambient sound under clearly articulated foreground speech.\n\nnon_diegetic_music:\nThroughout the shot, a flowing vibraphone melody over a quiet walking jazz bass and brushes follows <Audio 1>. The melody is clearly audible underneath the dialogue, continuing into the final pause.",
   "lines": [
    "这一杯，敬咱们的老朋友。"
   ],
   "order": 210,
   "people": 1,
   "scene": "",
   "gain": 0.6918
  },
  {
   "id": "VMU01",
   "ratio": 1.8,
   "title": [
    "Voice and Music for a Greeting",
    "音色与配乐引导迎客对白"
   ],
   "desc": [
    "A woman looks up with a smile and tells a friend she saved them a seat by the window.",
    "面包店里，女子抬头一笑，告诉朋友给他留了座。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMU01.jpg",
   "file": "media/VMU01.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMU01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      54,
      65,
      58,
      55,
      48,
      43,
      38,
      35,
      21,
      47,
      100,
      85,
      70,
      82,
      72,
      63,
      64,
      72,
      66,
      69,
      69,
      56,
      52,
      69,
      65,
      60,
      67,
      73,
      56,
      76,
      83,
      72,
      64,
      55,
      32,
      51,
      78,
      74,
      65,
      85,
      75,
      62,
      62,
      61,
      48,
      61,
      71,
      56,
      45,
      87,
      86,
      78,
      74,
      70,
      66,
      62,
      58,
      54,
      50,
      45,
      42,
      38,
      35,
      32,
      30,
      28,
      26,
      24,
      22,
      19,
      15,
      6
     ],
     "kind": "audio",
     "src": "inputs/VMU01-a1.wav",
     "role": "music",
     "gain": 2.3714
    },
    {
     "num": 2,
     "seconds": 3.44,
     "wave": [
      62,
      77,
      74,
      44,
      75,
      75,
      61,
      32,
      30,
      70,
      78,
      73,
      78,
      79,
      77,
      75,
      74,
      79,
      76,
      49,
      28,
      33,
      55,
      51,
      70,
      70,
      75,
      79,
      72,
      59,
      58,
      51,
      32,
      50,
      63,
      65,
      79,
      82,
      92,
      91,
      78,
      43,
      54,
      56,
      49,
      47,
      54,
      60,
      39,
      20,
      19,
      32,
      68,
      50,
      41,
      48,
      70,
      32,
      37,
      100,
      68,
      32,
      46,
      24,
      39,
      41,
      63,
      76,
      69,
      54,
      35,
      20
     ],
     "kind": "audio",
     "src": "inputs/VMU01-a2.wav",
     "role": "voice",
     "gain": 0.5754
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the smiling young woman with straight chestnut hair, side-swept bangs and a sand-colored collared blouse in <Picture 1>.\n<Audio 1> is the instrumental background music reference.\n<Audio 2> is the voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a short new sentence in the voice of <Audio 2>. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Audio 1>: reference - Match the tune, beat, instrumentation and timing of the score.\n<Audio 2>: reference - Use only the soft playful female timbre of <Audio 2> for the new words of <Subject 1>. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level close-up frames <Subject 1> in a sunlit bakery with pale wood shelves and soft reflections from a garden window. She looks up as someone arrives and breaks into a welcoming smile. With lips clearly visible, at 00:01.400 <Subject 1> (S1) says in the voice of <Audio 2>, <d>[Chinese] 给你留了座。</d> The lips close at the end of the sentence. Her eyes flick toward the window and back to her guest. The camera holds on the face for two quiet seconds.\n\noverall_soundscape:\nClear foreground speech, quiet room tone.\n\nnon_diegetic_music:\nThroughout the shot, a mellow bossa nova melody on nylon-string guitar over plucked bass and a soft shaker follows <Audio 1>. The melody remains audible under the voice and continues into the closing pause.",
   "lines": [
    "给你留了座。"
   ],
   "order": 211,
   "people": 1,
   "scene": "",
   "gain": 1.0351
  },
  {
   "id": "VMY05",
   "ratio": 1.8,
   "title": [
    "Spoken Invitation with Reference Music",
    "音色与配乐引导邀请语"
   ],
   "desc": [
    "On a terrace overlooking the bay, a man grins and invites a friend to collect seashells.",
    "海湾边的露台上，男子笑着邀朋友一起去捡贝壳。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMY05.jpg",
   "file": "media/VMY05.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMY05-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      70,
      71,
      61,
      50,
      52,
      39,
      97,
      83,
      70,
      76,
      60,
      49,
      80,
      82,
      72,
      68,
      65,
      58,
      65,
      95,
      79,
      65,
      67,
      53,
      42,
      91,
      72,
      57,
      62,
      54,
      43,
      82,
      85,
      62,
      71,
      70,
      56,
      66,
      100,
      69,
      57,
      71,
      56,
      42,
      92,
      71,
      57,
      77,
      58,
      49,
      82,
      89,
      72,
      67,
      52,
      55,
      45,
      47,
      34,
      30,
      27,
      24,
      21,
      18,
      15,
      12,
      10,
      6,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMY05-a1.wav",
     "role": "music",
     "gain": 1.5136
    },
    {
     "num": 2,
     "seconds": 7.68,
     "wave": [
      93,
      78,
      72,
      39,
      4,
      4,
      4,
      4,
      4,
      36,
      100,
      72,
      87,
      59,
      77,
      54,
      54,
      22,
      4,
      64,
      55,
      59,
      74,
      75,
      74,
      65,
      59,
      47,
      4,
      4,
      4,
      4,
      4,
      11,
      78,
      93,
      80,
      45,
      83,
      70,
      78,
      66,
      74,
      58,
      49,
      91,
      63,
      52,
      16,
      4,
      28,
      74,
      66,
      52,
      55,
      55,
      77,
      73,
      49,
      9,
      50,
      95,
      61,
      64,
      53,
      47,
      45,
      69,
      61,
      46,
      20,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMY05-a2.wav",
     "role": "voice",
     "gain": 1.1749
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with short dark hair, a navy and white tropical-print overshirt over a white T-shirt and a silver pendant in <Picture 1>.\n<Audio 1> is the instrumental background music reference.\n<Audio 2> is the voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a short new sentence in the voice of <Audio 2>. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Audio 1>: reference - Match the tune, beat, instrumentation and timing of the score.\n<Audio 2>: reference - Use only the clear mid-range male timbre of <Audio 2> for the new words of <Subject 1>. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level close-up frames <Subject 1> on a waterfront veranda with a blue bay and a soft row of moored boats behind him. He turns a little toward a friend and raises his eyebrows with a grin. With lips clearly visible, <Subject 1> (S1) says in the voice of <Audio 2>, <d>[Chinese] 一起捡贝壳吧！</d> The lips close at the end of the sentence. He looks out toward the water, still smiling. The camera holds on the face.\n\noverall_soundscape:\nClear foreground speech, quiet room tone.\n\nnon_diegetic_music:\nThroughout the shot, a bouncy mallet melody with strummed ukulele chords and short wooden clicks follows <Audio 1>. The melody remains audible under the voice and continues into the closing pause.",
   "lines": [
    "一起捡贝壳吧！"
   ],
   "order": 214,
   "people": 1,
   "scene": "",
   "gain": 1.0471
  },
  {
   "id": "VMY12",
   "ratio": 1.8,
   "title": [
    "Voice and Music for Tea Service",
    "音色与配乐引导请茶对白"
   ],
   "desc": [
    "A man looks up from the table and invites his guest to try the new tea.",
    "男子抬眼看向对面的客人，请他尝尝刚泡的新茶。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMY12.jpg",
   "file": "media/VMY12.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMY12-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      71,
      89,
      95,
      96,
      89,
      69,
      100,
      74,
      99,
      82,
      93,
      46,
      76,
      84,
      77,
      89,
      82,
      94,
      62,
      69,
      65,
      73,
      67,
      67,
      42,
      73,
      73,
      71,
      70,
      65,
      42,
      60,
      56,
      58,
      59,
      49,
      34,
      52,
      56,
      58,
      65,
      70,
      48,
      41,
      75,
      74,
      73,
      68,
      58,
      59,
      55,
      56,
      54,
      65,
      60,
      43,
      56,
      60,
      56,
      69,
      62,
      36,
      39,
      53,
      56,
      62,
      54,
      62,
      59,
      30,
      14,
      7
     ],
     "kind": "audio",
     "src": "inputs/VMY12-a1.wav",
     "role": "music",
     "gain": 1.1885
    },
    {
     "num": 2,
     "seconds": 8.4,
     "wave": [
      83,
      74,
      65,
      21,
      4,
      4,
      4,
      14,
      15,
      11,
      6,
      4,
      4,
      28,
      99,
      87,
      100,
      70,
      84,
      61,
      76,
      48,
      17,
      56,
      71,
      47,
      75,
      87,
      75,
      93,
      42,
      26,
      14,
      4,
      4,
      4,
      4,
      36,
      94,
      95,
      49,
      85,
      82,
      81,
      90,
      61,
      51,
      92,
      42,
      16,
      4,
      4,
      50,
      53,
      53,
      41,
      46,
      82,
      70,
      40,
      78,
      74,
      56,
      37,
      25,
      4,
      45,
      37,
      88,
      81,
      32,
      6
     ],
     "kind": "audio",
     "src": "inputs/VMY12-a2.wav",
     "role": "voice",
     "gain": 1.0116
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older man with short upright graying hair and a charcoal jacket with a Mandarin collar and white piping in <Picture 1>.\n<Audio 1> is the instrumental background music reference.\n<Audio 2> is the voice-timbre reference for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a short new sentence in the voice of <Audio 2>. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Audio 1>: reference - Match the tune, beat, instrumentation and timing of the score.\n<Audio 2>: reference - Use only the low husky male timbre of <Audio 2> for the new words of <Subject 1>. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level close-up frames <Subject 1> inside a traditional teahouse with a dark wooden lattice and green bamboo beyond the window. He breathes in quietly, then looks up at his guest across the table. With lips clearly visible, <Subject 1> (S1) says in the voice of <Audio 2>, <d>[Chinese] 尝尝这杯新茶。</d> The lips close at the end of the sentence. He closes his lips and gives an approving nod. The camera holds on the face.\n\noverall_soundscape:\nClear foreground speech, quiet room tone.\n\nnon_diegetic_music:\nThroughout the shot, a lyrical wooden flute melody over gently picked acoustic strings follows <Audio 1>. The melody remains audible under the voice and continues into the closing pause.",
   "lines": [
    "尝尝这杯新茶。"
   ],
   "order": 215,
   "people": 1,
   "scene": "",
   "gain": 1.0593
  },
  {
   "id": "VMR04",
   "ratio": 1.8,
   "title": [
    "Stage Dialogue with Two Voices and Music",
    "舞台对白的双音色与配乐控制"
   ],
   "desc": [
    "Under warm stage lights, a woman asks the man beside her if he wants to hear more. He nods and asks for another song.",
    "暖色舞台灯下，女子问身旁的男子还想不想听。他点点头，请她再来一首。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/VMR04.jpg",
   "file": "media/VMR04.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/VMR04-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/VMR04-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "seconds": 5.2,
     "wave": [
      60,
      84,
      67,
      73,
      75,
      72,
      84,
      82,
      76,
      67,
      81,
      82,
      75,
      93,
      69,
      59,
      71,
      77,
      74,
      86,
      91,
      71,
      63,
      69,
      73,
      76,
      92,
      93,
      89,
      80,
      86,
      75,
      72,
      94,
      80,
      65,
      68,
      86,
      84,
      68,
      83,
      60,
      43,
      78,
      93,
      79,
      92,
      82,
      64,
      60,
      80,
      78,
      62,
      100,
      92,
      81,
      55,
      36,
      18,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMR04-a1.wav",
     "role": "music",
     "gain": 0.5888
    },
    {
     "num": 2,
     "seconds": 8.32,
     "wave": [
      93,
      96,
      73,
      18,
      4,
      4,
      4,
      4,
      4,
      4,
      13,
      86,
      91,
      95,
      81,
      87,
      62,
      78,
      60,
      17,
      4,
      82,
      91,
      80,
      100,
      95,
      88,
      81,
      84,
      5,
      4,
      4,
      4,
      12,
      12,
      5,
      4,
      42,
      98,
      95,
      59,
      90,
      90,
      96,
      83,
      69,
      88,
      61,
      58,
      11,
      4,
      4,
      4,
      34,
      99,
      89,
      62,
      74,
      99,
      94,
      70,
      24,
      4,
      84,
      87,
      97,
      71,
      67,
      91,
      71,
      59,
      4
     ],
     "kind": "audio",
     "src": "inputs/VMR04-a2.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.8035
    },
    {
     "num": 3,
     "seconds": 2.54,
     "wave": [
      12,
      80,
      81,
      82,
      80,
      78,
      76,
      70,
      69,
      66,
      66,
      57,
      45,
      15,
      9,
      7,
      7,
      4,
      4,
      4,
      4,
      4,
      52,
      61,
      71,
      76,
      91,
      84,
      94,
      87,
      88,
      63,
      67,
      72,
      74,
      52,
      88,
      93,
      88,
      86,
      79,
      80,
      71,
      76,
      83,
      73,
      76,
      77,
      73,
      80,
      83,
      89,
      87,
      88,
      86,
      87,
      67,
      55,
      87,
      75,
      42,
      70,
      57,
      73,
      100,
      67,
      66,
      63,
      46,
      34,
      16,
      9
     ],
     "kind": "audio",
     "src": "inputs/VMR04-a3.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.0351
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young woman with straight dark brown hair tucked behind one ear, a dangling silver star earring and a sleeveless dark top in <Picture 1>.\n<Subject 2> is the man with short curly black hair and rectangular glasses, a white T-shirt and a deep teal scarf under a dark jacket in <Picture 2>.\n<Audio 1> is an instrumental music reference for the background score.\n<Audio 2> is the voice-timbre sample for <Subject 1> (S1).\n<Audio 3> is the voice-timbre sample for <Subject 2> (S2).\n\nsummary:\n[reference generation + audio reference] <Subject 1> on the left and <Subject 2> on the right speak new Mandarin dialogue in the voices of <Audio 2> and <Audio 3> respectively. <Audio 1> guides the instrumental score.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep the face, hairstyle and clothing from <Picture 2> throughout the shot.\n<Audio 1>: reference - Match the rhythm, melody and instrumental color of <Audio 1> in the background music.\n<Audio 2>: reference - Use only the female voice timbre of <Audio 2> for <Subject 1>. Generate the new words in the script. Exclude the sample’s original speech content.\n<Audio 3>: reference - Use only the male voice timbre of <Audio 3> for <Subject 2>. Generate the new words in the script. Exclude the sample’s original speech content.\n\ndetailed_description:\n[Shot 1] A fixed eye-level chest-up two-shot shows <Subject 1>, the woman on the left and <Subject 2>, the man on the right, in a dark concert hall with amber stage lights blurred behind them. Both mouths are visible. With a playful lift of her eyebrows she glances at him. <Subject 1> (S1) asks in the timbre of <Audio 2>, <d>[Chinese] 还想听吗？</d> <Subject 2> listens in silence. When the question ends, <Subject 2> (S2) replies in the timbre of <Audio 3>, <d>[Chinese] 当然，再来一首！</d> <Subject 1> listens with lips together. She smiles and he nods.\n\noverall_soundscape:\nQuiet ambient sound under clearly articulated foreground speech.\n\nnon_diegetic_music:\nThroughout the shot, a high sparkling synth melody over a lively even dance beat with a deep bass pulse follows <Audio 1>. The melody is clearly audible underneath the dialogue, continuing into the final pause.",
   "lines": [
    "还想听吗？",
    "当然，再来一首！"
   ],
   "order": 216,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.6457
  },
  {
   "id": "G08b",
   "ratio": 1.7916666666666667,
   "title": [
    "Last-Frame Exit with Music",
    "尾帧与配乐引导走出教室"
   ],
   "desc": [
    "A student with a yellow backpack looks back across the desks, walks past the camera and leaves the classroom empty.",
    "背黄书包的学生回望教室，沿左侧过道走出画面，留下窗前空荡的桌椅。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/G08b.jpg",
   "file": "media/G08b.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/G08b-i1.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 5.2,
     "wave": [
      54,
      71,
      70,
      68,
      65,
      66,
      63,
      46,
      33,
      81,
      78,
      74,
      71,
      69,
      68,
      60,
      48,
      80,
      80,
      78,
      53,
      77,
      82,
      100,
      81,
      82,
      77,
      74,
      78,
      79,
      71,
      72,
      72,
      71,
      71,
      76,
      82,
      79,
      76,
      75,
      77,
      85,
      85,
      78,
      74,
      88,
      95,
      78,
      80,
      75,
      71,
      68,
      69,
      66,
      61,
      73,
      91,
      67,
      62,
      51,
      46,
      38,
      30,
      24,
      29,
      16,
      11,
      10,
      9,
      8,
      8,
      7
     ],
     "kind": "audio",
     "src": "inputs/G08b-a1.wav",
     "role": "music",
     "gain": 0.507
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the last frame of [Shot 1], the exact closing frame at 5.17 seconds.\n<Subject 1> is an adult student with short curly hair, a cream shirt, dark trousers and a mustard canvas backpack.\n<Audio 1> is the complete instrumental score, the only audio track for [Shot 1].\n\nsummary:\n[keyframe completion + audio reuse] <Subject 1> pauses beside the last row of desks, then leaves the classroom. The shot ends on <Picture 1>. <Audio 1> supplies the entire 5.167-second soundtrack.\n\nretention_analysis:\n<Picture 1> ([Shot 1] last frame): fully_preserved - Match the entire composition, lighting and visible details at the closing frame.\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the cream shirt, short curls and mustard backpack while the student is visible.\n<Audio 1>: fully_copy - Reuse the complete signal of <Audio 1> one-to-one as the entire final soundtrack, with its original melody, timbre, rhythm, dynamics and timing intact.\n\ndetailed_description:\n[Shot 1] Live-action, a static wide shot from the front of a dim classroom. Three ceiling fans hang motionless above the long desks. Light from the barred window at the back outlines <Subject 1> standing at the end of the leftmost row. He looks back across the empty chairs, then turns into the open aisle on the left. He walks toward the camera and passes out through the left edge. His mustard backpack rocks gently with his stride. The patch of sunlight on the floor reappears behind him. Hold the empty classroom for the final half second, matching the window bars, rows of chairs, shadows and ceiling fans in <Picture 1> exactly. Lips stay closed throughout. From the opening frame to the last, only <Audio 1> plays in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, singing, vocalizations, breaths, environmental ambience, movement sounds or sound effects. No additional audio layers.\n\nnon_diegetic_music:\n<Audio 1> is the sole audience-only score. Play it in full from 0.00 seconds through the end of the shot. Preserve the source melody, instrumental timbres, tempo, phrasing and changes in volume exactly, with no remixing, looping, cuts or added fades.",
   "lines": [],
   "order": 124,
   "people": 1,
   "scene": "",
   "gain": 0.6383
  },
  {
   "id": "L01",
   "ratio": 2.7083333333333335,
   "title": [
    "Motion Transfer with Reference Music",
    "动作迁移与配乐控制"
   ],
   "desc": [
    "A man in a plaid shirt crouches in the smoke. He looks down past his shoulder, then rises and turns toward the light.",
    "格衫男子俯身蹲在烟雾里。他侧过头，越过肩膀向下看，随后起身转向亮处。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/L01.jpg",
   "file": "media/L01.mp4",
   "family": "RVA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/L01-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/L01-v1.jpg",
     "kind": "video",
     "src": "inputs/L01-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 5.9,
     "wave": [
      79,
      89,
      92,
      89,
      88,
      80,
      84,
      98,
      91,
      90,
      77,
      73,
      70,
      70,
      70,
      72,
      78,
      78,
      70,
      65,
      65,
      64,
      59,
      66,
      68,
      67,
      69,
      65,
      70,
      57,
      68,
      78,
      85,
      80,
      85,
      80,
      74,
      74,
      72,
      75,
      100,
      86,
      84,
      86,
      80,
      77,
      70,
      70,
      65,
      65,
      56,
      50,
      53,
      52,
      51,
      52,
      53,
      49,
      47,
      45,
      43,
      44,
      45,
      46,
      47,
      43,
      38,
      24,
      22,
      17,
      11,
      9
     ],
     "kind": "audio",
     "src": "inputs/L01-a1.wav",
     "role": "music",
     "gain": 0.6166
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the adult man in a brown plaid shirt with a white bandage around his forehead from <Picture 1>. Follow the crouch, head turn and rise of the sole man in <Video 1>.\n<Video 1> is the visual performance reference for the original scene, composition, camera and physical action. Its audio is disabled.\n<Audio 1> is the supplied instrumental score and the only sound in the target video.\n\nsummary:\n[reference generation + audio reuse] In drifting smoke, <Subject 1> from <Picture 1> looks down, glances back and begins to rise. Follow the first 5.875 seconds of <Video 1> for the action and camera. <Audio 1> supplies the entire 5.875-second soundtrack.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the identity, hair and clothing visible in <Picture 1>. Apply the crouch, head turn and rise of the sole man in <Video 1> to this person.\n<Video 1> (appears in [Shot 1]): partially_preserved - Retain the original setting, light, viewpoint and physical performance from the first 5.875 seconds of <Video 1>. Replace the cast with the pictured people. Omit all speaking mouth movements and all source sound.\n<Audio 1>: fully_copy - Use the complete original signal of <Audio 1> one-to-one as the final soundtrack. Preserve every phrase, the original melody, instrumental timbres, tempo, dynamics and timing.\n\ndetailed_description:\n[Shot 1] Live-action in the muted gray light of <Video 1>. A wide horizontal composition puts the head and shoulders of <Subject 1> at the left against rolling pale smoke. He is bent forward in profile facing right. His chin drops and his gaze follows his shoulder toward the ground. During the middle of the shot he looks back past his shoulder, his brow tightening under the bandage. Near the end he lifts his torso and turns toward the brighter smoke. Follow the lateral reframing and the change of scale in the opening 5.875 seconds. Keep the shirt pattern and bandage stable as the smoke drifts by. No one speaks or mouths words. From the opening frame to the final frame, <Audio 1> plays alone in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, narration, singing, breaths, vocalizations, room tone, outdoor ambience, action sounds or effects. There are no other audio tracks.\n\nnon_diegetic_music:\nThe audience hears <Audio 1> as the sole foreground score. Reuse it in full from 0.00 seconds to the end, keeping the melody, timbre, rhythm and volume changes unchanged, with no remix, looping, cuts or added fades.",
   "lines": [],
   "order": 119,
   "people": 1,
   "scene": "original",
   "gain": 0.6918
  },
  {
   "id": "B143",
   "ratio": 2.0,
   "title": [
    "Speaker and Listener Motion Transfer",
    "说话人与听者动作迁移"
   ],
   "desc": [
    "Two portraits replace the actors on the sofa while the silent clip guides the woman’s glance and the man’s reaction.",
    "用两张照片替换沙发上的两位演员，沿用无声参考片里女方抬眼说话、男方侧脸聆听的节奏。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/B143.jpg",
   "file": "media/B143.mp4",
   "family": "RV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B143-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/B143-i2.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/B143-v1.jpg",
     "kind": "video",
     "src": "inputs/B143-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated on a sofa speaking to <Subject 2> beside her in a quiet indoor setting. <Subject 1>'s appearance is referenced from <Picture 1>, <Subject 2>'s appearance is referenced from <Picture 2>, and the single static medium two-shot composition, pacing, and performer actions are referenced from <Video 1>. Her dialogue is presented as on-screen speech.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the woman's facial features, white blazer, black top, earring, ring, and seated posture are consistently maintained across the shot. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained. The task retains the profile orientation. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video uses a realistic live-action style with warm indoor lighting, soft background bokeh, and a static medium two-shot framing.\n[Shot 1] A static medium two-shot reproduces <Video 1>'s composition and pacing: <Subject 1>, the woman in the white blazer over a black top from <Picture 1>, sits on the left side of a beige sofa, her body angled slightly toward the right. Her left arm is extended along the back of the sofa, her hand relaxed and her ring visible, while a dark gray cushion rests beneath the arm. <Subject 2>, whose appearance follows <Picture 2>, sits on the right in profile, facing her, with his head turned toward her, his rimless glasses visible, and his hands out of frame. Behind them, a warm table lamp glows on the left, and a large dark ceramic vessel with an illuminated interior sits between them in the background, its light softly blurred against the quiet domestic setting. The framing is eye-level, with the two heads placed in the upper half of the frame and the sofa occupying the lower half; the woman's white blazer contrasts with the man's striped polo, and the beige sofa connects them across the frame. <Subject 1> (S1) begins with her gaze lowered and her lips closed, then lifts her eyes toward <Subject 2>, her lips parting as she says, <d>[Chinese] 我就是想做点儿自己喜欢做的事儿.</d> The only vocal event is her on-screen line. Her expression shifts subtly as she talks: her brows move slightly, her mouth shapes the words, and her head tilts a small amount. <Subject 2> remains still in profile, listening, his gaze directed toward her and his expression neutral and attentive. No physical interaction occurs between them, and neither performer changes seat position. The background remains unchanged. The camera holds steady throughout, with no movement, keeping both subjects in the same medium two-shot composition from start to finish; the reference video's single-shot rhythm is preserved, with the speaking action occupying the full duration and no cut, shot-size change, or camera repositioning.\n\noverall_soundscape:\nA quiet indoor room with a very low noise floor and minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "我就是想做点儿自己喜欢做的事儿."
   ],
   "order": 7,
   "people": 2,
   "scene": "",
   "gain": 0.2818
  },
  {
   "id": "Y03",
   "ratio": 1.7916666666666667,
   "title": [
    "Text-Guided Actor Replacement",
    "文本指定人物替换"
   ],
   "desc": [
    "A man in a red raincoat takes the woman’s place. He glances to the right as tires sweep past on the wet street.",
    "红雨衣男子替换了原片中的女子。绿灯下，他循着湿路上的车声望向右侧。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/Y03.jpg",
   "file": "media/Y03.mp4",
   "family": "TV2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "still": "inputs/Y03-v1.jpg",
     "kind": "video",
     "src": "inputs/Y03-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is a broad-shouldered man in his fifties with close-cropped gray hair, a square jaw and a red raincoat with the hood down. Transfer the movement, gaze and expression of the performer in the center in <Video 1> to this person.\n<Video 1> is the silent performance reference for the camera, framing and timing of the action. Keep the background and spatial layout from this clip.\n\nsummary:\n[reference generation] A man scans the road beneath a green signal. Text specifies the new cast. <Video 1> guides the performance and camerawork and supplies the setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): attribute_transfer - Use only the gestures, timing, gaze and expression of the performer in the center in <Video 1>. Give the new character the appearance described in the prompt.\n<Video 1>: fully_preserved - Follow the framing, camera movement and sequence of gestures in one uninterrupted shot. Retain the original setting, layout and lighting.\n\ndetailed_description:\nA medium view on a misty street at night. A green arrow glows above frame left, a round green light hangs to its right and amber streetlamps blur in the distance.\n[Shot 1] <Subject 1>, a broad-shouldered man in his fifties with close-cropped gray hair, a square jaw and a red raincoat with the hood down, is in the center. He faces the lens from slightly right of center. A car passes outside the frame with a soft rush of water. He turns his head a little toward screen right, shifting his weight as he listens. Teal light edges his hair and catches the red fabric. Keep the subtle camera drift and the small change of scale of the original. His lips stay closed and his gaze holds at the end. The camera follows the framing of <Video 1> through the final moment.\n\noverall_soundscape:\nAiry night traffic and the rise and fall of wet tires passing nearby. No speech.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 66,
   "people": 1,
   "scene": "original",
   "gain": 0.912
  },
  {
   "id": "E2-04",
   "ratio": 1.8695652173913044,
   "title": [
    "Speech and Final Expression Control",
    "尾帧与录音约束表情变化"
   ],
   "desc": [
    "Her smile fades over the recorded line as she turns toward the pose in the final frame.",
    "跟随输入台词，女子逐渐收起笑容，转向尾图中的姿态。"
   ],
   "type": "key",
   "groups": [
    "key"
   ],
   "poster": "posters/E2-04.jpg",
   "file": "media/E2-04.mp4",
   "family": "RA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/E2-04-i1.webp",
     "role": "last"
    },
    {
     "num": 1,
     "seconds": 3.09,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      59,
      98,
      79,
      56,
      64,
      63,
      40,
      76,
      76,
      65,
      62,
      64,
      59,
      51,
      38,
      29,
      16,
      9,
      5,
      4,
      4,
      4,
      4,
      47,
      54,
      51,
      53,
      8,
      100,
      88,
      62,
      44,
      65,
      63,
      71,
      52,
      53,
      49,
      49,
      46,
      29,
      21,
      14,
      9,
      4,
      4,
      4,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/E2-04-a1.wav",
     "role": "speech",
     "gain": 0.8511
    }
   ],
   "prompt": "subject_definitions:\n<Picture 1> is the last frame of [Shot 1], serving as the exact ending-frame reference for the target video.\n<Subject 1> is A young East Asian woman with long straight black hair, fair skin, dark eyes, and a small mole on her neck, wearing a white ribbed top under a black jacket with white piping, shown in <Picture 1>.\n<Audio 1> is the synchronized speech track for <Subject 1> (S1), containing the supplied speaker's speech at its original timeline positions.\n\nsummary:\n[last frame completion + audio reuse] For the target video, at 3.09 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced. A close-up of a young woman speaking to a man whose back is to the camera, with her dialogue presented as on-screen speech.\n\nretention_analysis:\n<Picture 1> ([Shot 1] last frame): fully_preserved - <Picture 1> is fully preserved as the exact ending frame of the target video.\n<Subject 1> (appears in [Shot 1]): fully_preserved - The woman's facial features, long black hair, white ribbed top, and black jacket with white piping remain consistent throughout the shot.\n<Audio 1>: partially_copy - the supplied speech signal is copied directly at its original timeline positions while the target's other audio layers remain separate.\n\ndetailed_description:\nLive-action cinematic footage with soft natural lighting, shallow depth of field, and a handheld close-up camera.\n[Shot 1] A close-up frames <Subject 1>, the young woman with long straight black hair, positioned on the right side of the frame, facing left toward a man whose back and shoulder occupy the left foreground. The background is a softly blurred outdoor setting with muted greenery and indistinct structures. The camera remains relatively steady with subtle handheld movement. The woman's expression shifts from a slight smile to a more neutral, attentive look as she engages with the man. Her mouth moves as if speaking, and her gaze remains fixed on him. <Subject 1> (S1), with the synchronized speech signal copied directly from <Audio 1>, says, <d>[Chinese] 保密单位，我就更不愿意了。</d> The man's dark jacket and the back of his head are visible in the foreground, partially obscuring the left side of the frame. The lighting is soft and diffused, casting gentle shadows on her face. The target video ends on the exact visual state established by <Picture 1>.\n\noverall_soundscape:\nQuiet outdoor ambience with faint, distant environmental noise and a low noise floor.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "保密单位，我就更不愿意了。"
   ],
   "order": 12,
   "people": 2,
   "scene": "",
   "gain": 0.6026
  },
  {
   "id": "B90",
   "ratio": 1.7916666666666667,
   "title": [
    "Portrait-Guided Head Turn",
    "人像引导转头动作"
   ],
   "desc": [
    "A woman in a cream sweater turns away from the light.",
    "女子穿着参考图中的米色毛衣，缓缓转向一旁。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B90.jpg",
   "file": "media/B90.mp4",
   "family": "R2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B90-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman defined by the whole-person appearance in <Picture 1>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated in a dimly lit room with a bar area, decorative pottery, and soft lighting. The camera remains steady while <Subject 1> turns her head slightly, maintaining a quiet, introspective mood.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the woman's whole-person appearance is defined by <Picture 1> and remains the visual identity throughout the shot.\n\ndetailed_description:\nThe target video uses a quiet, cinematic interior style with soft, low-key lighting and a restrained, introspective atmosphere.\n[Shot 1] A steady medium shot frames <Subject 1> seated on a couch in a dimly lit room. <Subject 1> is positioned in the foreground, shown in profile as she turns her head slightly to the side. Her expression is thoughtful and subdued, with small, controlled movements of the head and face. Behind her, the room contains a bar area with bottles, a large terracotta vase, and soft lighting that casts gentle shadows across the scene. The camera remains fixed, keeping the focus on <Subject 1>'s subtle posture, gaze, and facial expression while the background stays softly out of focus. The overall mood remains quiet and contemplative through the end of the shot.\n\noverall_soundscape:\nA quiet indoor room tone with faint ambient stillness continues throughout the video.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 34,
   "people": 1,
   "scene": "",
   "gain": 12.5893
  },
  {
   "id": "B414",
   "ratio": 1.7916666666666667,
   "title": [
    "Recasting with Source Audio",
    "保留原声换角"
   ],
   "desc": [
    "A silver-haired woman takes the reader’s place. Her glance and the sound of the folder follow the source clip.",
    "白衣男子换成了银发女子，抬眼、放下文件和转头的动作伴随原片声音。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/B414.jpg",
   "file": "media/B414.mp4",
   "family": "TV2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "withAudio": true,
     "still": "inputs/B414-v1.jpg",
     "kind": "video",
     "src": "inputs/B414-v1.mp4",
     "role": "motion",
     "soundtrack": {
      "kind": "audio",
      "role": "sourceAudio",
      "num": 1,
      "src": "inputs/B414-soundtrack.wav",
      "seconds": 5.167,
      "wave": [
       42,
       28,
       38,
       68,
       72,
       64,
       61,
       61,
       55,
       64,
       71,
       62,
       61,
       61,
       61,
       100,
       97,
       90,
       82,
       75,
       62,
       79,
       76,
       71,
       71,
       70,
       76,
       87,
       82,
       80,
       82,
       71,
       60,
       53,
       47,
       43,
       52,
       56,
       61,
       65,
       73,
       53,
       50,
       97,
       74,
       82,
       73,
       69,
       62,
       49,
       78,
       82,
       88,
       91,
       85,
       80,
       79,
       77,
       72,
       68,
       66,
       59,
       52,
       91,
       84,
       74,
       72,
       71,
       71,
       76,
       73,
       70
      ],
      "gain": 1.5136
     }
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older adult woman whose target appearance is defined by the supplied text: oval face, soft arched eyebrows, almond-shaped eyes, straight nose, high cheekbones, rounded jaw, faint crow's feet, a small scar on the left cheek, receding hairline, shoulder-length wavy silver-grey hair with a side parting, no facial hair, a deep forest-green chunky ribbed knit turtleneck sweater, and a crisp white cotton shirt underneath.\n<Video 1> is the source video to be edited; its synchronized soundtrack is also supplied as <Audio 1>.\n<Audio 1> is the enabled synchronized soundtrack of <Video 1>, reused as the complete final audio track.\n\nsummary:\n[video editing + audio reuse] The target video is an edited version of <Video 1>. The principal person's appearance is replaced with <Subject 1> while preserving the source movement, scene, framing, subject scale, and camera continuity. Attributes outside the visible crop are identity metadata only; do not zoom out, extend the body, or change the composition to reveal them.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the defined target appearance is applied to the principal person in the visible crop.\n<Video 1> (source video structure, scene, framing, and movement): partially_preserved - the source movement, scene, framing, subject scale, and camera continuity are retained while the principal person's appearance is changed.\n<Audio 1>: fully_copy - the complete synchronized source soundtrack is reused without replacing its speech, ambience, effects, or music.\n\ndetailed_description:\nThe target video is a realistic indoor office or consultation-room scene with soft, even lighting and a static medium close-up composition.\n[Shot 1] The synchronized soundtrack <Audio 1> is copied continuously from <Video 1>. The shot is framed from a slightly low angle, maintaining consistent focus on the principal person's upper body and face. The background contains a light-colored wall, a white shelf, and a large potted green plant to the right. <Subject 1> is seated, looking down at a document held in their hands. The person lifts their head, shifting their gaze from the document to look forward and slightly to the side. The head turns further to the side, and the mouth opens slightly in reaction. The source framing and subject scale are preserved throughout the shot.\n\noverall_soundscape:\nThe original ambience and synchronized physical sounds are retained within the complete copied soundtrack <Audio 1>.\n\nnon_diegetic_music:\nAny audience-only music already present in <Audio 1> is retained unchanged as part of the complete copied soundtrack; no additional score is added.",
   "lines": [],
   "order": 43,
   "people": 1,
   "scene": "",
   "gain": 1.4125
  },
  {
   "id": "R13",
   "ratio": 0.55,
   "title": [
    "Dance Transfer to a New Setting",
    "跨场景舞步迁移"
   ],
   "desc": [
    "The dancer steps out, lifts a knee and reaches forward, following the performer in the white suit.",
    "湖岸边的舞者跟随白西装男子的动作，侧步、提膝，再向前伸出双手。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/R13.jpg",
   "file": "media/R13.mp4",
   "family": "RV2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/R13-i1.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/R13-v1.jpg",
     "kind": "video",
     "src": "inputs/R13-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the dancer with dark twin ponytails, a navy long-sleeved top with white trim, a blue plaid skirt, long white socks and dark shoes in <Picture 1>. Her footwork and arm swings follow the single dancer in <Video 1>.\n<Video 1> is the silent reference for the shot framing, camera movement and timing of the performance.\n\nsummary:\n[reference generation] <Subject 1> steps and hops on a lakeside boardwalk. <Video 1> guides the change of stance and the buoyant arm swings.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Keep her twin ponytails, white trim, plaid skirt and dark shoes consistent during the turns and hop.\n<Video 1> (single-shot framing and performance timing): fully_preserved - follow its camera path and action sequence throughout the shot. Cast and surroundings are defined independently.\n\ndetailed_description:\nClear afternoon light sparkles on a calm lake. Low wooden rails lead toward a line of hills beyond the boardwalk.\n[Shot 1] A vertical full-body view follows the small lateral camera drift of <Video 1>. <Subject 1> from <Picture 1> starts on a diagonal step with one arm trailing. She rotates to face forward, letting both arms sweep low to either side. Her feet open apart and close together. Around 00:02.700 she steps out sharply with both hands raised in front of her shoulders. She straightens, closes her feet and drops her arms. During the last two beats she springs onto one foot, bends the other leg and reaches forward with open palms. She lands with a soft wooden tap and sweeps her hands outward as her ponytails settle. Keep her whole silhouette visible for all 5.17 seconds.\n\noverall_soundscape:\nLight water movement in the distance. The wooden landing is audible below the beat. No speaking or singing.\n\nnon_diegetic_music:\nA buoyant instrumental pop rhythm with a walking bass line, muted brass and a crisp snare. A brief brass accent marks the hop.",
   "lines": [],
   "order": 50,
   "people": 1,
   "scene": "high",
   "gain": 0.2065
  },
  {
   "id": "MV04",
   "ratio": 2.1904761904761907,
   "title": [
    "Voice Transfer to a Ticket Clerk",
    "指定音色播报发车时间"
   ],
   "desc": [
    "A ticket clerk looks up at a traveler and gives him the next departure time.",
    "售票员抬眼看向窗口前的旅客，告诉他下一班车的发车时间。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/MV04.jpg",
   "file": "media/MV04.mp4",
   "family": "RA2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/MV04-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 6.8,
     "wave": [
      73,
      82,
      75,
      76,
      41,
      9,
      4,
      4,
      4,
      4,
      4,
      36,
      100,
      95,
      89,
      54,
      79,
      72,
      81,
      79,
      62,
      88,
      79,
      80,
      82,
      55,
      54,
      41,
      8,
      4,
      4,
      4,
      4,
      4,
      4,
      49,
      95,
      89,
      45,
      79,
      87,
      79,
      85,
      69,
      56,
      60,
      71,
      39,
      30,
      10,
      4,
      4,
      36,
      87,
      83,
      58,
      56,
      73,
      76,
      67,
      40,
      80,
      75,
      73,
      56,
      58,
      67,
      71,
      54,
      42,
      5,
      4
     ],
     "kind": "audio",
     "src": "inputs/MV04-a1.wav",
     "role": "voice",
     "gain": 0.7674
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a rose blazer with swept-back hair shown in <Picture 1>.\n<Audio 1> is the voice-timbre sample for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a new line in the voice of <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the face, hair and clothing from <Picture 1> for the whole shot.\n<Audio 1>: reference - Use the even, slightly airy female timbre of the speaker for the new words below. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level medium close-up frames <Subject 1>. A station ticket window frames her shoulders. She looks down at a timetable, then lifts her eyes toward a traveler at the window. The mouth stays clearly visible. <Subject 1> (S1) says in the voice of <Audio 1>, <d>[Chinese] 今晚还有一班车，九点四十开。</d> She pauses before the departure time. After speaking she gives a small nod with lips closed.\n\noverall_soundscape:\nA clear foreground voice and very quiet room tone. One speaker throughout.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "今晚还有一班车，九点四十开。"
   ],
   "order": 182,
   "people": 1,
   "scene": "",
   "gain": 0.4624
  },
  {
   "id": "MV07",
   "ratio": 2.1904761904761907,
   "title": [
    "Portrait and Voice Control",
    "人像与音色联合控制"
   ],
   "desc": [
    "An older woman reminds someone to wash up before dinner. She smiles and looks back down at a basket of beans.",
    "老人叮嘱家人先洗手，再笑着低头看向桌上的一篮豆子。"
   ],
   "type": "voice",
   "groups": [
    "sound"
   ],
   "poster": "posters/MV07.jpg",
   "file": "media/MV07.mp4",
   "family": "RA2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/MV07-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 2.184,
     "wave": [
      44,
      33,
      29,
      33,
      38,
      34,
      34,
      34,
      30,
      30,
      31,
      71,
      72,
      65,
      54,
      48,
      50,
      66,
      76,
      68,
      64,
      47,
      49,
      42,
      25,
      22,
      22,
      40,
      78,
      66,
      75,
      72,
      74,
      68,
      44,
      32,
      25,
      20,
      50,
      81,
      86,
      90,
      100,
      85,
      55,
      65,
      57,
      42,
      31,
      73,
      79,
      69,
      32,
      32,
      30,
      29,
      53,
      69,
      89,
      73,
      57,
      69,
      70,
      60,
      73,
      86,
      65,
      54,
      50,
      47,
      42,
      79
     ],
     "kind": "audio",
     "src": "inputs/MV07-a1.wav",
     "role": "voice",
     "gain": 0.881
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the older woman in a green floral blouse with silver hair shown in <Picture 1>.\n<Audio 1> is the voice-timbre sample for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reference] <Subject 1> from <Picture 1> speaks a new line in the voice of <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain the face, hair and clothing from <Picture 1> for the whole shot.\n<Audio 1>: reference - Use the mature female timbre and lightly emphatic articulation of the speaker for the new words below. The recording provides vocal character only.\n\ndetailed_description:\n[Shot 1] A steady eye-level medium close-up frames <Subject 1>. She is seated at a kitchen table beside a basket of fresh beans. She looks up toward the doorway with a fond, admonishing expression. The mouth stays clearly visible. <Subject 1> (S1) says in the voice of <Audio 1>, <d>[Chinese] 洗了手再过来，饭马上就好。</d> Her lips meet for the pause. She smiles after the last word and looks down at the beans.\n\noverall_soundscape:\nA clear foreground voice and very quiet room tone. One speaker throughout.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "洗了手再过来，饭马上就好。"
   ],
   "order": 180,
   "people": 1,
   "scene": "",
   "gain": 0.4955
  },
  {
   "id": "G06",
   "ratio": 2.0,
   "title": [
    "Portrait and Music in a Tracking Shot",
    "人像与配乐引导跟拍"
   ],
   "desc": [
    "A man in a gray sweater slows beneath a planetarium dome. A band of projected stars sweeps across his shoulder and cheek as he looks up.",
    "灰衫男子在天文馆里放慢脚步，抬头仰望穹顶。投影的星光从他肩头掠过，照亮脸颊。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/G06.jpg",
   "file": "media/G06.mp4",
   "family": "RA2VA",
   "seconds": 5.167,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/G06-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "seconds": 5.2,
     "wave": [
      52,
      75,
      86,
      91,
      88,
      87,
      87,
      86,
      85,
      82,
      99,
      83,
      80,
      91,
      81,
      88,
      97,
      92,
      95,
      93,
      87,
      81,
      88,
      94,
      98,
      87,
      84,
      87,
      81,
      76,
      87,
      81,
      86,
      87,
      85,
      78,
      77,
      94,
      99,
      98,
      91,
      83,
      80,
      80,
      94,
      96,
      85,
      84,
      80,
      75,
      79,
      100,
      96,
      91,
      81,
      97,
      99,
      85,
      70,
      63,
      60,
      49,
      24,
      16,
      12,
      10,
      8,
      7,
      6,
      5,
      4,
      4
     ],
     "kind": "audio",
     "src": "inputs/G06-a1.wav",
     "role": "music",
     "gain": 0.4416
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the adult man from <Picture 1>, with short dark hair, a gray crewneck sweater with pushed-up sleeves and dark trousers.\n<Audio 1> is the complete instrumental score, the only audio track for [Shot 1].\n\nsummary:\n[reference generation + audio reuse] <Subject 1> walks through a moving projection inside a planetarium and looks up. <Picture 1> provides his appearance. <Audio 1> supplies the entire 5.167-second soundtrack.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve his facial proportions, hair, gray knit texture and the pushed-up sleeves from <Picture 1>.\n<Audio 1>: fully_copy - Reuse the complete signal of <Audio 1> one-to-one as the entire final soundtrack, with its original melody, timbre, rhythm, dynamics and timing intact.\n\ndetailed_description:\n[Shot 1] Live-action, a chest-height tracking shot follows <Subject 1> from the side as he walks to the right beneath a deep blue planetarium dome. A sweeping band of projected stars crosses his gray sweater and then his cheek. He slows, turns his face slightly toward the lens and tips his head upward. As he stops, the camera glides just ahead of him to reveal his eyes in three-quarter view. A bright arc travels across the dark dome behind him, its reflection passing through his eyes. His shoulders relax into a still final pose. Lips stay closed throughout. From the opening frame to the last, only <Audio 1> plays in the foreground at its original level.\n\noverall_soundscape:\nNo dialogue, singing, vocalizations, breaths, environmental ambience, movement sounds or sound effects. No additional audio layers.\n\nnon_diegetic_music:\n<Audio 1> is the sole audience-only score. Play it in full from 0.00 seconds through the end of the shot. Preserve the source melody, instrumental timbres, tempo, phrasing and changes in volume exactly, with no remixing, looping, cuts or added fades.",
   "lines": [],
   "order": 117,
   "people": 1,
   "scene": "",
   "gain": 0.5248
  },
  {
   "id": "B53",
   "ratio": 2.3333333333333335,
   "title": [
    "Portrait-Guided Tea Service",
    "人像引导茶桌动作与音效"
   ],
   "desc": [
    "The young man from the portrait sits across from an older man. Each movement of the teaware brings a soft clink.",
    "参考图中的青年坐在茶桌左边。对方移动茶壶、摆放小杯，瓷器碰触茶盘的声音清晰可辨。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B53.jpg",
   "file": "media/B53.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B53-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man in <Picture 1>, whose whole-person appearance is defined by that reference.\n<Subject 2> is the older man in a pink Boston Red Sox t-shirt, seated on the right side of the low wooden table.\n\nsummary:\n[reference generation] The target video shows <Subject 1> and <Subject 2> seated across from each other at a low wooden table in a dimly lit indoor space. <Subject 1> remains still while <Subject 2> handles a traditional tea set and holds a cigarette.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the young man's whole-person appearance is retained from <Picture 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the older man's pink Boston Red Sox t-shirt and tea-set actions are retained.\n\ndetailed_description:\nThe target video uses a quiet, realistic indoor style with dim, soft lighting.\n[Shot 1] A steady medium shot shows a dimly lit room with a large window revealing parked cars outside. <Subject 1> sits on the left side of a low wooden table, leaning forward with his hands resting on his knees and observing the scene. <Subject 2> sits on the right, handling a traditional tea set arranged on a dark wooden tray. He moves a small teapot and cup, places a cup on the table, and gestures occasionally with his right hand while holding a cigarette in his mouth. He then brings the cigarette to his lips. The camera remains steady throughout the quiet interaction.\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 16,
   "people": 1,
   "scene": "",
   "gain": 7.8524
  },
  {
   "id": "B100",
   "ratio": 2.375,
   "title": [
    "Eating Motion from a Portrait",
    "人像引导进食动作"
   ],
   "desc": [
    "The camera follows a boy to the table and settles as he reaches into the cereal bowl.",
    "镜头跟着男孩来到餐桌旁。他坐下，从碗里捏起麦片。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B100.jpg",
   "file": "media/B100.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B100-i1.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> walking into a dimly lit room, sitting at a table, and eating colorful cereal. <Picture 1> provides the boy's whole-person appearance reference, while the room, table, and breakfast items are generated from the described scene.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n\ndetailed_description:\nThe target video uses a realistic, dimly lit domestic style with soft, low-key lighting and a quiet indoor atmosphere.\n[Shot 1] The scene opens in a dimly lit room with patterned wallpaper, dark curtains, and a radiator beneath a window. <Subject 1>, whose appearance follows <Picture 1>, walks slowly toward a table. The camera remains steady in a medium shot, gradually revealing more of the table as he approaches. He turns to face forward and sits down. He looks down at the table, where various breakfast items are visible, including a mug, a glass, and an orange container. He then begins eating from a bowl of colorful cereal, reaching toward the bowl and bringing food to his mouth. The shot continues to hold on him at the table as he eats.\n\noverall_soundscape:\nQuiet indoor room tone with faint, soft sounds of a child moving and eating cereal.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 35,
   "people": 1,
   "scene": "",
   "gain": 12.5893
  },
  {
   "id": "R01",
   "ratio": 2.0,
   "title": [
    "Object Handoff with Two Pose Tracks",
    "双人分轨姿态控制物品交接"
   ],
   "desc": [
    "Two separate pose tracks guide a handoff in a theatre foyer. The man takes the gold envelope and looks down at it.",
    "两条骨架分别控制男女演员。剧院门厅里，女子递出金色信封，男子接过后低头细看。"
   ],
   "type": "pose",
   "groups": [
    "pose"
   ],
   "poster": "posters/R01.jpg",
   "file": "media/R01.mp4",
   "family": "RV2VA",
   "seconds": 4.458,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/R01-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/R01-i2.webp",
     "role": "portrait"
    },
    {
     "num": 1,
     "still": "inputs/R01-v1.jpg",
     "kind": "video",
     "src": "inputs/R01-v1.mp4",
     "role": "pose",
     "subject": 1
    },
    {
     "num": 2,
     "still": "inputs/R01-v2.jpg",
     "kind": "video",
     "src": "inputs/R01-v2.mp4",
     "role": "pose",
     "subject": 2
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young man with a brown fringe, charcoal blazer and white crew-neck shirt in <Picture 1>. His posture and reach follow <Video 1>.\n<Subject 2> is the woman with long brown hair, drop earrings and a pink lace blouse with a pointed collar in <Picture 2>. Her gestures follow <Video 2>.\n<Video 1> is the silent pose sequence for the person on screen left.\n<Video 2> is the synchronized silent pose sequence for the person on screen right.\n\nsummary:\n[reference generation] <Subject 2> hands a gold envelope to <Subject 1> in a theatre foyer. Their movements follow <Video 2> and <Video 1> respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Retain his face, fringe and open jacket as he accepts the invitation on the left.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Keep her hair, earrings and lace collar visible on the right as she offers the card.\n<Video 1> (left pose sequence): fully_preserved - keep the left figure’s position, joint trajectories and pauses throughout the shot.\n<Video 2> (right pose sequence): fully_preserved - keep the right figure’s position and movement on the same clock as <Video 1>.\n\ndetailed_description:\nAmber sconces cast small pools of light over dark red velvet and polished brass. The actors and the card stay in sharp focus.\n[Shot 1] A fixed eye-level medium two-shot frames <Subject 1> on the left facing right and <Subject 2> on the right facing left, with clear space between them at waist level. A burgundy curtain hangs behind them. The man from <Picture 1> rests his hands together and watches the woman from <Picture 2> look down at a flat, matte gold envelope held between her hands. At 00:01.500 she extends it horizontally toward him along the arm path in <Video 2>. He drops his gaze and leans in, reaching with the hand nearer the envelope as in <Video 1>. Near 00:02.700 the stiff paper flexes with a dry flick as his fingers close around the free edge. She releases it and lowers her hands. He draws the envelope inward and studies it while she looks up at him. Hold the quiet final pose through the end of the 4.46-second shot.\n\noverall_soundscape:\nA hushed indoor ambience surrounds one close paper rustle at the handoff. Both people remain silent.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 28,
   "people": 2,
   "scene": "",
   "gain": 3.6728
  },
  {
   "id": "B22",
   "ratio": 1.7916666666666667,
   "title": [
    "Assisted Motion from Two Portraits",
    "双人像引导搀扶动作"
   ],
   "desc": [
    "A clinician supports a patient as he leans back onto the scanner table.",
    "检查室里，医护人员托住患者的后背，扶他慢慢躺下。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B22.jpg",
   "file": "media/B22.mp4",
   "family": "R2VA",
   "seconds": 10.125,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B22-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/B22-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly patient in a hospital gown, whose whole-person appearance is defined by <Picture 1>.\n<Subject 2> is the medical professional whose appearance follows <Picture 2>, whose whole-person appearance is defined by <Picture 2>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> being guided by <Subject 2> to lie down on a scanner table in a dimly lit medical imaging room. The scene is illuminated by the soft blue light from a large circular MRI machine.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the elderly patient's whole-person appearance, including the hospital gown, is retained as defined by <Picture 1>.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the appearance defined by <Picture 2> is retained.\n\ndetailed_description:\nThe target video uses a realistic cinematic style with dim, cool-toned lighting.\n[Shot 1] The scene opens in a dimly lit medical imaging room featuring a large circular MRI machine with a glowing opening. <Subject 1>, the elderly patient in a hospital gown, is seated on the scanner table, facing away from the machine. <Subject 2>, the medical professional whose appearance follows <Picture 2>, stands beside them, gently guiding them to lie down. The patient slowly reclines onto the table, positioning their head near the MRI opening. The medical professional places a hand on the patient's chest, ensuring proper alignment. The patient remains still with eyes closed, lying flat on the table as the professional steps back slightly, maintaining a watchful stance. The scene is illuminated by the soft blue light from the MRI, casting subtle shadows across the room.\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 37,
   "people": 2,
   "scene": "",
   "gain": 1.2023
  },
  {
   "id": "EXT-46-2",
   "ratio": 2.238095238095238,
   "title": [
    "Motion Transfer with Props and Speech",
    "道具与对白引导动作迁移"
   ],
   "desc": [
    "Two portraits, an abacus and a landscape painting change the scene as the shopkeeper rises to ask a question.",
    "四张参考图给出掌柜、来客、算盘和山水画。掌柜起身，用所给的对白反问来客。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/EXT-46-2.jpg",
   "file": "media/EXT-46-2.mp4",
   "family": "RVA2VA",
   "seconds": 3.75,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/EXT-46-2-i1.webp",
     "role": "portrait"
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/EXT-46-2-i2.webp",
     "role": "portrait"
    },
    {
     "num": 3,
     "kind": "image",
     "src": "inputs/EXT-46-2-i3.webp",
     "role": "abacus"
    },
    {
     "num": 4,
     "kind": "image",
     "src": "inputs/EXT-46-2-i4.webp",
     "role": "painting"
    },
    {
     "num": 1,
     "seconds": 3.165,
     "wave": [
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      7,
      57,
      42,
      72,
      78,
      58,
      51,
      42,
      39,
      44,
      80,
      86,
      100,
      84,
      78,
      87,
      50,
      65,
      86,
      71,
      41,
      33,
      45,
      73,
      69,
      55,
      50,
      42,
      29,
      71,
      74,
      71,
      43,
      46,
      48,
      37,
      25,
      27,
      34,
      51,
      46,
      40,
      40,
      32,
      31,
      31,
      29,
      18,
      15,
      15,
      12,
      11,
      4
     ],
     "kind": "audio",
     "src": "inputs/EXT-46-2-a1.wav",
     "role": "speech",
     "gain": 1.122
    },
    {
     "num": 1,
     "still": "inputs/EXT-46-2-v1.jpg",
     "kind": "video",
     "src": "inputs/EXT-46-2-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the elderly man in a brown jacket whose appearance comes from <Picture 1> and whose actions, expressions, gaze, and interactions come from <Video 1>.\n<Subject 2> is the young man in a beige suit jacket whose appearance comes from <Picture 2> and whose actions, expressions, gaze, and foreground posture come from <Video 1>.\n<Subject 3> is the wooden abacus on the desk from <Picture 3>.\n<Subject 4> is the framed traditional Chinese landscape painting on the wall from <Picture 4>.\n<Video 1> is the reference video providing the composition, camera movement, and performance timeline.\n<Audio 1> is the reused speech stem track for <Subject 1> (S1).\n\nsummary:\n[reference generation + audio reuse] The target video frames <Subject 1> behind a wooden counter with <Subject 3> and <Subject 4> as <Subject 2> stands in the right foreground, following <Video 1> for static over-the-shoulder composition and performance. <Subject 1>'s bewildered Mandarin question is reused from <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the elderly man's neatly combed white hair, tan jacket over a dark blue top, white collared undershirt, and dark-framed eyeglasses from <Picture 1>, along with his perplexed performance from <Video 1>, are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the young man's short dark hair and light brown jacket over a collared shirt in the right foreground from <Picture 2>, along with his motionless listening posture from <Video 1>, are retained.\n<Subject 3> (appears in [Shot 1]): fully_preserved - the wooden abacus on the counter in the center foreground from <Picture 3> is retained.\n<Subject 4> (appears in [Shot 1]): fully_preserved - the framed traditional Chinese landscape painting on the top-left wall from <Picture 4> is retained.\n<Video 1> (composition, camera movement, and performance timeline): fully_preserved - the static medium over-the-shoulder framing, shallow depth of field, and performance pacing are retained.\n<Audio 1>: partially_copy - <Audio 1> is copied as the target video's speech for <Subject 1> layer while other layers remain separate.\n\ndetailed_description:\nThe target video is cinematic and realistic, featuring a muted, warm brown and beige color palette with soft, localized lighting from a desk lamp that creates a dimly lit, vintage indoor atmosphere.\n[Shot 1] Following the static medium over-the-shoulder composition of <Video 1>, the shot is framed from behind <Subject 2> on the right, looking toward <Subject 1> (S1) behind a wooden counter on the left. <Subject 2> in the right foreground has short dark hair and wears a light brown jacket over a collared shirt, seen in partial left profile and kept slightly out of focus due to the shallow depth of field. In sharp focus in the left midground, <Subject 1> (S1) has neatly combed white hair and wears a tan jacket over a dark blue top and a white collared undershirt. On the counter between them sit <Subject 3>, the wooden abacus in the center foreground, and a pale green gooseneck desk lamp angled downward, casting a bright, cool light onto the counter and <Subject 1>'s face. Behind <Subject 1> (S1), the aged white wall is covered with yellowed newspapers, alongside <Subject 4>, the framed traditional Chinese landscape painting at the top left, and a wooden coat hanger suspended from a nail to the right of <Subject 4>. To the right of <Subject 1> (S1), a dark wooden window lattice separates his area from the right side of the room, where a framed yellow paper displaying the numbers \"8765\" hangs near the top and black handwritten Chinese text is visible on the far right wall. At the start of the clip, <Subject 1> (S1) leans forward over the counter with his left forearm resting on the surface, looking down toward the desktop with furrowed brows as a soft rustling sound plays in the quiet room. He immediately begins rising and straightening his torso while lifting his gaze toward <Subject 2>. As he straightens up, his right hand comes into view holding a pair of dark-framed eyeglasses, which he lowers toward the counter while speaking in Mandarin in a raspy, aged male voice with a questioning, slightly bewildered tone reused from <Audio 1>: <d>[Mandarin] 你说的这是什么地下话呀？</d> Throughout his utterance, his eyebrows remain raised and knitted together, his eyes stay fixed on <Subject 2>, and his mouth moves in sync with the words before remaining slightly open in a perplexed expression as he finishes speaking and lowers the glasses out of view below the counter edge. Meanwhile, <Subject 2> stands nearly motionless in the right foreground, looking slightly downward toward the counter and <Subject 1>.\n\noverall_soundscape:\nA soft rustling sound plays at the start in the quiet vintage indoor room.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你说的这是什么地下话呀？"
   ],
   "order": 39,
   "people": 2,
   "scene": "new",
   "gain": 0.9441
  },
  {
   "id": "C16b",
   "ratio": 2.1052631578947367,
   "title": [
    "Two-Person Dialogue and Shared Gaze",
    "双人对白与共同视线生成"
   ],
   "desc": [
    "A streak of light crosses the palace sky. She turns to ask if he saw it. He answers, and they both look up again.",
    "一道流星划过宫墙上空。女子回头问他看见了没，男子答完，两人又一同仰头。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/C16b.jpg",
   "file": "media/C16b.mp4",
   "family": "R2VA",
   "seconds": 6.583,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/C16b-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/C16b-i2.webp",
     "role": "portrait"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the woman in a gold embroidered robe with a wide floral collar and a pink flower in her dark headpiece in <Picture 1>.\n<Subject 2> is the man with a slender mustache, a tall ribbed gold-trimmed court hat and a dark purple brocade robe in <Picture 2>.\n\nsummary:\n[reference generation] <Subject 1> and <Subject 2> watch a meteor pass above a palace terrace. Their appearances come from <Picture 1> and <Picture 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Her facial features, floral headpiece and golden embroidered robe follow <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - His face, slender mustache, tall court hat and purple brocade collar follow <Picture 2> throughout the shot.\n\ndetailed_description:\nA richly colored historical night scene places warm lantern light against a deep indigo sky.\n[Shot 1] The camera looks slightly upward across a carved stone balustrade. <Subject 1> stands at the left in her embroidered golden robe. <Subject 2> stands to her right in deep purple, his tall court hat fully inside the frame. Both are framed from the upper chest up at the same distance from the lens. Warm light from two low lanterns illuminates their eyes, mouths and the gold thread of their collars. The dark silhouette of a tiled roof occupies the far right edge behind them. A clear band of sky remains above and between their heads. A few dim stars are visible in the blue.\n\nA single bright streak crosses the open patch of sky from upper left to lower right, thinning rapidly to a point and fading. The woman’s eyes follow it. She glances toward the man, her face still in three-quarter view. <Subject 1> (S1) asks in a quick, delighted voice, <d>[Chinese] 你也看见了？</d> Her mouth opens distinctly and she finishes on a rising note. He keeps his lips closed, eyes still raised, while she speaks. There is a beat of silence. The man turns his eyes toward her. <Subject 2> (S2) answers in a mellow lower voice, <d>[Chinese] 看见了，真亮。</d> He pauses briefly after the first phrase. She listens with a quiet, closed smile.\n\nBoth voices have stopped by the fifth second. They turn their eyes back to the sky together, their chins lifting only slightly. The flower in her hair trembles in the breeze. The camera holds the two illuminated faces under the now still patch of stars for the final moment.\n\noverall_soundscape:\nQuiet night insects and a gentle wind through the roof tiles are audible in the open air.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "你也看见了？",
    "看见了，真亮。"
   ],
   "order": 53,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4955
  },
  {
   "id": "B94",
   "ratio": 1.5833333333333333,
   "title": [
    "Portrait-Guided Speech and Pointing",
    "人像引导说话与指向动作"
   ],
   "desc": [
    "A railway worker points both ways as she stammers out a question. Her colleague turns to listen.",
    "蒸汽机车画前，女职工指向两侧，犹豫着问出心里的疑惑。同事转头听她说话。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/B94.jpg",
   "file": "media/B94.mp4",
   "family": "R2VA",
   "seconds": 8.0,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B94-i1.webp",
     "role": "portrait",
     "portraitPreview": true,
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the man in a dark blue railway uniform with a red tie.\n\nsummary:\n[reference generation] The target video shows <Subject 1> gesturing while speaking to <Subject 2> in front of a framed vintage train painting. <Picture 1> provides the whole-person appearance reference for <Subject 1>, while the man, background, and interaction are generated from the described scene.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the man's described dark blue railway uniform and red tie are retained.\n\ndetailed_description:\nThe target video uses a realistic indoor scene style with even, bright lighting and a steady medium close-up composition.\n[Shot 1] The scene shows <Subject 1>, whose appearance follows <Picture 1>, positioned on the left side of the frame. She gestures with her hands while speaking, her expression shifting from animated to concerned as she points and talks. Facing her is <Subject 2>, a man in a matching dark blue railway uniform with red trim, a red tie, and a name badge, who listens intently and leans in slightly. He responds with a serious look and occasionally nods. Behind them is a large framed painting of a vintage train on a track with trees in the background, and a red banner is partially visible to the right. The camera remains steady throughout the shot, keeping both figures in a medium close-up and highlighting their faces and attire.\n\nDuring this shot, the spoken exchange accompanies the visual actions in the following order:\n<Subject 1> (S1) says with synchronized mouth movement: <d>[Chinese] 这、这、这、这水头会不会是啊?无名氏.</d>\n\noverall_soundscape:\nQuiet indoor room tone with no prominent physical sound effects.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "这、这、这、这水头会不会是啊?无名氏."
   ],
   "order": 59,
   "people": 1,
   "scene": "",
   "gain": 0.7244
  },
  {
   "id": "B154",
   "ratio": 2.0833333333333335,
   "title": [
    "Dialogue Motion Transfer",
    "双人对话动作迁移"
   ],
   "desc": [
    "One man asks why Feng got no votes. His friend turns to him and says he voted for Feng too.",
    "左边的男子纳闷，自己明明投给了峰哥，怎么一张票都没有？身旁的朋友转过头，说他也投了。"
   ],
   "type": "transfer",
   "groups": [
    "transfer"
   ],
   "poster": "posters/B154.jpg",
   "file": "media/B154.mp4",
   "family": "RV2VA",
   "seconds": 8.708,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/B154-i1.webp",
     "role": "portrait",
     "cutout": true
    },
    {
     "num": 1,
     "still": "inputs/B154-v1.jpg",
     "kind": "video",
     "src": "inputs/B154-v1.mp4",
     "role": "motion"
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the young East Asian man on the left, whose whole-person appearance is defined by <Picture 1>; his visual performance is provided by the left performer in <Video 1>.\n<Subject 2> is the second young man on the right, with short dark hair and wearing a white lab coat over a green shirt; his visual performance is provided by the right performer in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video reproduces <Video 1>'s side-by-side two-shot composition and performance timeline with <Subject 1> on the left and <Subject 2> on the right in a colorful indoor room. <Subject 1> questions why his vote for Feng-ge produced no ballots while <Subject 2> agrees and echoes his confusion. <Picture 1> supplies <Subject 1>'s appearance.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the second man's short dark hair, white lab coat over a green shirt, and right-side position are retained throughout the shot.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video is live-action, cinematic, with cool blue and purple ambient lighting against a colorful painted wall background.\n[Shot 1] The camera holds a static medium close-up, reproducing <Video 1>'s side-by-side composition and continuous pacing. The frame places <Subject 1> on the left and <Subject 2> on the right, both shown from the chest up before a colorful painted wall with yellow, blue, red, and teal panels and a dark shuttered panel behind them. The cool light falls across their faces and shirt collars while the background remains softly out of focus. <Subject 1>, whose appearance follows <Picture 1>, grips the strap over his shoulder at chest height. <Subject 2>, the second young man, wears a white lab coat over a green shirt and stands close beside him. Both bodies remain oriented mostly forward, and the only large movements are head turns and facial changes. At the opening, <Subject 1> faces slightly toward the right side of the frame, his brow furrowed and mouth open, while <Subject 2> faces forward and slightly upward with his lips pressed together. <Subject 1> (S1) says, <d>[Chinese] 有点奇怪哎,我明明投的是峰哥.</d> As he speaks, <Subject 2> turns his head toward <Subject 1>, keeping his mouth closed and listening. <Subject 1> presses his lips together, glances away, and then continues, <Subject 1> (S1): <d>[Chinese] 怎么一张选票都没有呢?</d> <Subject 2> (S2) responds, <d>[Chinese] 对啊,我.</d> His head remains turned toward <Subject 1>, and his expression echoes the same puzzlement. <Subject 1> turns his head to the right to face him with his lips pursed and brow still drawn, while <Subject 2> (S2) continues, <d>[Chinese] 明明也投峰哥.</d> The black strap and his gripping hand remain in place throughout the exchange, and the background colors and shuttered panel remain fixed behind them. The two men then settle into a brief silence, their gazes meeting across the small space between them as the static framing holds.\n\noverall_soundscape:\nQuiet indoor room ambience with a faint, low-level environmental hum and subtle room tone; no prominent physical or environmental sound effects.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "有点奇怪哎,我明明投的是峰哥.",
    "怎么一张选票都没有呢?",
    "对啊,我.",
    "明明也投峰哥."
   ],
   "order": 67,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.3055
  },
  {
   "id": "X19",
   "ratio": 1.826086956521739,
   "title": [
    "Coordinated Gaze from Two Portraits",
    "双人像引导同步转头"
   ],
   "desc": [
    "A woman in red looks up through the cable car window. Her companion follows her gaze as the fog clears and snowy peaks come into view.",
    "红衣女子抬眼望向缆车窗外。同行的男子顺着她的视线看去，雾气散开，雪峰露了出来。"
   ],
   "type": "image",
   "groups": [
    "image"
   ],
   "poster": "posters/X19.jpg",
   "file": "media/X19.mp4",
   "family": "R2VA",
   "seconds": 5.875,
   "refs": [
    {
     "num": 1,
     "kind": "image",
     "src": "inputs/X19-i1.webp",
     "role": "portrait",
     "portraitPreview": true,
     "cutout": true
    },
    {
     "num": 2,
     "kind": "image",
     "src": "inputs/X19-i2.webp",
     "role": "portrait",
     "cutout": true
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the brown-haired woman in a bright red quilted jacket over a white shirt in <Picture 1>.\n<Subject 2> is the short-haired man in a dark blue zip-up fleece with sunglasses resting on his head in <Picture 2>.\n\nsummary:\n[reference generation] Two travelers ride a cable car out of the fog. <Picture 1> and <Picture 2> supply the appearances of <Subject 1> and <Subject 2>, respectively.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the brown-haired woman in a bright red quilted jacket over a white shirt from <Picture 1> throughout the shot.\n<Subject 2> (appears in [Shot 1]): fully_preserved - Preserve the facial features, hairstyle, clothing and colors of the short-haired man in a dark blue zip-up fleece with sunglasses resting on his head from <Picture 2> throughout the shot.\n\ndetailed_description:\n[Shot 1] A single live-action shot lasts 5.88 seconds. A steady chest-up two-shot inside a glass cable car places <Subject 1> at the left, <Subject 2> on the right. The windows behind them are filled with pearly fog. As the car rises, the fog drops below the windows to reveal bright snow peaks and a clear blue sky. Sunlight spreads over their faces. She turns toward the view with widening eyes. He follows her gaze, leans slightly toward the glass and smiles. The vertical window posts and the sunglasses stay steady.\n\noverall_soundscape:\nA soft, continuous cable whir, a muted rumble from the track and wind around the cabin. No dialogue.\n\nnon_diegetic_music:\nN/A",
   "lines": [],
   "order": 102,
   "people": 2,
   "scene": "",
   "gain": 0.5129
  },
  {
   "id": "B503",
   "ratio": 1.875,
   "title": [
    "Recasting with Two Reference Voices",
    "双人换角与双音色控制"
   ],
   "desc": [
    "He explains that he was checking whether she was asleep. She looks down at the bowl and tells him what kept her awake.",
    "男子解释自己只是想看看她睡着没有。女子低头看了看手里的碗，说自己放心不下阿比。"
   ],
   "type": "edit",
   "groups": [
    "edit"
   ],
   "poster": "posters/B503.jpg",
   "file": "media/B503.mp4",
   "family": "Video + voices",
   "seconds": 12.25,
   "refs": [
    {
     "num": 1,
     "still": "inputs/B503-v1.jpg",
     "kind": "video",
     "src": "inputs/B503-v1.mp4",
     "role": "motion"
    },
    {
     "num": 1,
     "seconds": 7.28,
     "wave": [
      78,
      70,
      100,
      77,
      8,
      4,
      13,
      13,
      8,
      4,
      67,
      80,
      91,
      86,
      70,
      68,
      64,
      87,
      80,
      92,
      70,
      85,
      93,
      89,
      78,
      67,
      82,
      41,
      4,
      4,
      15,
      21,
      13,
      5,
      36,
      88,
      89,
      73,
      77,
      88,
      89,
      85,
      90,
      74,
      57,
      78,
      63,
      68,
      81,
      26,
      4,
      4,
      4,
      85,
      93,
      76,
      70,
      68,
      91,
      89,
      75,
      77,
      74,
      96,
      76,
      81,
      73,
      89,
      54,
      80,
      54,
      4
     ],
     "kind": "audio",
     "src": "inputs/B503-a1.wav",
     "role": "voice",
     "speakerSide": "left",
     "gain": 0.7586
    },
    {
     "num": 2,
     "seconds": 9.04,
     "wave": [
      61,
      88,
      60,
      62,
      69,
      54,
      25,
      4,
      4,
      4,
      39,
      97,
      87,
      100,
      89,
      86,
      68,
      70,
      75,
      66,
      67,
      80,
      68,
      72,
      73,
      88,
      60,
      40,
      37,
      10,
      4,
      11,
      9,
      4,
      4,
      40,
      89,
      93,
      68,
      67,
      79,
      89,
      65,
      87,
      61,
      52,
      67,
      94,
      50,
      33,
      16,
      4,
      19,
      64,
      69,
      57,
      52,
      67,
      74,
      75,
      47,
      86,
      79,
      72,
      65,
      39,
      40,
      76,
      78,
      44,
      41,
      15
     ],
     "kind": "audio",
     "src": "inputs/B503-a2.wav",
     "role": "voice",
     "speakerSide": "right",
     "gain": 1.2589
    }
   ],
   "prompt": "subject_definitions:\n<Subject 1> is the 30-year-old woman with shoulder-length blonde hair in a neat bun, a soft round face with light freckles, and a white medical scrub top, replacing the young man in the light grey collared work jacket on the left in <Video 1>.\n<Subject 2> is the 55-year-old man with thick grey curly hair, a full beard, a rugged square jaw, and a navy blue casual flannel shirt, replacing the older man in the dark olive-green button-up jacket on the right in <Video 1>.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S2); the reference recording’s words are not copied.\n<Audio 2> is the voice-timbre reference for <Subject 2> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The scene depicts a conversation in a traditional courtyard between <Subject 1> and <Subject 2>, where <Subject 2> explains he was checking if the other was sleeping, and <Subject 1> responds that she cannot sleep because of a pet named Abi.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the blonde woman in white scrubs is fully preserved.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the target appearance of the bearded man in a navy flannel shirt is fully preserved.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure and timing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - its timbre guides <Subject 2>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video is a realistic cinematic scene with muted, natural lighting in a traditional courtyard.\n[Shot 1] The scene opens in a courtyard with a white tiled wall and a wooden window frame on the right. <Subject 2>, the 55-year-old man with thick grey curly hair, a full beard, and a navy blue flannel shirt, stands on the right side of the frame, facing left. <Subject 1>, the 30-year-old woman with blonde hair in a neat bun and a white medical scrub top, stands on the left, facing right. <Subject 2> (S1), using the voice timbre of <Audio 2>, begins speaking, gesturing with his hands as he explains, <d>[Chinese] 不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.</d> From 0.00 to 8.36 seconds. He maintains a conversational posture, looking at <Subject 1>. <Subject 1> listens, her expression neutral. At 9.00 seconds, <Subject 1> (S2), using the voice timbre of <Audio 1>, responds, <d>[Chinese] 哎呀我倒是想睡啊放不下阿比.</d> From 9.00 to 11.55 seconds. She holds a white bowl in her hands, looking down at it briefly before looking back at <Subject 2>. The video ends at 12.25 seconds with both subjects holding their final positions in the courtyard.\n\noverall_soundscape:\nQuiet outdoor courtyard room tone with minimal ambient sound.\n\nnon_diegetic_music:\nN/A",
   "lines": [
    "不是哎我我没想偷看你啊我是主要看看你还有没有在睡觉睡觉我就不吵你了.",
    "哎呀我倒是想睡啊放不下阿比."
   ],
   "order": 69,
   "people": 2,
   "dialogue": true,
   "scene": "",
   "gain": 0.4677
  }
 ]
};
