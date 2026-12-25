window.MODEL_CASES = [
 {
  "id": "B7",
  "slug": "dining",
  "tab": [
   "Two-Person Placement",
   "双人位置控制"
  ],
  "guide": [
   "Who picks up the white napkin? The woman in green should sit in front, with the woman in the printed top at the table behind her.",
   "看谁拿起白餐巾。前景应是绿毛衣女子，穿印花上衣的女子坐在后桌。"
  ],
  "at": 3.58,
  "refs": [
   {
    "kind": "image",
    "src": "models/B7-ref0.webp",
    "name": [
     "Portrait · foreground",
     "前景人像"
    ]
   },
   {
    "kind": "image",
    "src": "models/B7-ref1.webp",
    "name": [
     "Portrait · background",
     "后景人像"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B7-ours.mp4",
    "poster": "models/B7-ours.jpg",
    "seconds": 10.13,
    "gain": 0.6918,
    "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated in a dimly lit train dining car, smiling, adjusting her hair, and handling a white napkin while <Subject 2> observes from another table in the background.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained.\n\ndetailed_description:\nThe target video uses a realistic cinematic style with dim, warm interior lighting and a quiet, intimate atmosphere.\n[Shot 1] A steady medium shot shows a dimly lit train dining car with wooden paneling and curtains. <Subject 1>, whose appearance follows <Picture 1>, is seated at a table in the foreground, smiling and adjusting her hair while engaging in conversation. She picks up a white napkin, brings it to her face, then folds it and places it back on the table. In the background, <Subject 2>, whose appearance follows <Picture 2>, is seated at another table and observes the scene. The camera remains steady, capturing the warm lighting and the quiet interaction between the two women.\n\nDuring this shot, the spoken exchange accompanies the visual actions in the following order:\n<Subject 1> (S1) says with synchronized mouth movement: <d>[Russian] Да, я из Финляндии. Туристка? Я не туристка. Я учу с археологией.</d>\n\noverall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B7-h3.mp4",
    "poster": "models/B7-h3.jpg",
    "seconds": 10.13,
    "gain": 0.6918
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B7-seedance_2_0.mp4",
    "poster": "models/B7-seedance_2_0.jpg",
    "seconds": 11.1,
    "gain": 9.7724
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B7-seedance_2_5.mp4",
    "poster": "models/B7-seedance_2_5.jpg",
    "seconds": 11.07,
    "gain": 1.9275
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B7-kling_v4.mp4",
    "poster": "models/B7-kling_v4.jpg",
    "seconds": 11.04,
    "gain": 0.302
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B7-wan_3_0.mp4",
    "poster": "models/B7-wan_3_0.jpg",
    "seconds": 11.03,
    "gain": 0.537
   }
  ],
  "focus": [
   "Two portrait references",
   "前后景人像"
  ]
 },
 {
  "id": "B548",
  "slug": "glance",
  "tab": [
   "Head Turn Transfer",
   "转头动作迁移"
  ],
  "guide": [
   "The voice sample is a greeting. Listen for the new words about the landscape and compare her turn at 3.5 seconds with the source video.",
   "参考女声在打招呼，成片改说“荒凉贫瘠的地方”。对照原片看她约 3.5 秒时转向画面左侧，再转回右侧露出笑容。"
  ],
  "at": 3.54,
  "refs": [
   {
    "kind": "video",
    "src": "models/B548-ref0.mp4",
    "poster": "models/B548-ref0.jpg",
    "name": [
     "Source · silent",
     "原片 · 无声"
    ],
    "seconds": 5.88,
    "withAudio": false
   },
   {
    "kind": "audio",
    "src": "models/B548-ref1.wav",
    "gain": 0.7499,
    "name": [
     "Voice",
     "音色"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B548-ours.mp4",
    "poster": "models/B548-ours.jpg",
    "seconds": 5.88,
    "gain": 0.4315,
    "prompt": "subject_definitions:\n<Subject 1> is the older adult woman in the target video, featuring an oval face, straight eyebrows, almond-shaped eyes, a prominent nose, high cheekbones, a soft jaw, and faint crow's feet. She has a receding hairline with shoulder-length wavy hair, a center parting, and dark brown hair with silver streaks. She wears a simple olive-green cotton dress with a high collar, layered under a heavy, textured brown wool cardigan.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The original male subject is replaced by <Subject 1>, an older adult woman in a brown wool cardigan, who speaks a single line of Chinese dialogue while looking off-camera in a rural setting.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the older adult woman, including her facial features, silver-streaked hair, and brown wool cardigan, is fully preserved.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure, camera framing, and the subject's head-turning motion from the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video presents a cinematic, realistic style with a cool, desaturated color palette and soft, overcast outdoor lighting.\n[Shot 1] The scene opens on a medium close-up of <Subject 1>, an older adult woman with shoulder-length wavy hair featuring dark brown and silver streaks, wearing a heavy textured brown wool cardigan over an olive-green high-collar dress. She is positioned in the center-left of the frame, with a blurred background of rustic wooden structures and a blue-tinted roof. <Subject 1> (S1), using the voice timbre of <Audio 1>, begins speaking, her mouth moving in sync with the dialogue, <d>[Chinese] 是一个荒凉贫瘠的地方这么看上去也是广阔天地呀.</d> From 0.00 to 5.88 seconds, she maintains a steady gaze toward the right side of the frame. Her expression is calm and observant, with subtle shifts in her mouth and eyebrows as she speaks. The camera remains static, keeping her face as the primary focus. As the dialogue concludes, her expression softens into a slight, knowing smile, and she holds this final state until the video ends at 5.875 seconds.\n\noverall_soundscape:\nA quiet, outdoor rural ambience with a faint, low-level wind or natural room tone that supports the dialogue without being intrusive.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B548-h3.mp4",
    "poster": "models/B548-h3.jpg",
    "seconds": 5.88,
    "gain": 0.6918
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B548-seedance_2_0.mp4",
    "poster": "models/B548-seedance_2_0.jpg",
    "seconds": 6.08,
    "gain": 0.5248
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B548-seedance_2_5.mp4",
    "poster": "models/B548-seedance_2_5.jpg",
    "seconds": 5.73,
    "gain": 0.5623
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B548-kling_v4.mp4",
    "poster": "models/B548-kling_v4.jpg",
    "seconds": 6.04,
    "gain": 0.3846
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B548-wan_3_0.mp4",
    "poster": "models/B548-wan_3_0.jpg",
    "seconds": 6.04,
    "gain": 0.5129
   }
  ],
  "listenHint": [
   "The voice sample is a greeting. The woman uses that voice to describe a landscape. The prompt asks for the original head turn but also describes a steady rightward gaze. Use the silent video to compare the turn.",
   "这段问候与成片中描述风景的话内容不同。提示词一处要求保留原片的转头，另一处要求持续看向画面右侧。这里请对照无声原片看转头的方向和时机。"
  ],
  "cue": [
   "cross",
   2.6
  ],
  "focus": [
   "Cross-pair voice",
   "参考音色说新台词"
  ]
 },
 {
  "id": "B529",
  "slug": "lookup",
  "tab": [
   "Gaze Transfer",
   "视线迁移"
  ],
  "guide": [
   "Compare how far she bows her head at 2 seconds and when she looks up. Listen for “赞成我上书” in the voice from the greeting.",
   "对照参考视频，看她在第 2 秒低头的幅度和随后抬眼的时机。再听她用问候录音里的音色说出“赞成我上书”。"
  ],
  "at": 4.08,
  "refs": [
   {
    "kind": "video",
    "src": "models/B529-ref0.mp4",
    "poster": "models/B529-ref0.jpg",
    "name": [
     "Source · silent",
     "原片 · 无声"
    ],
    "seconds": 8.0,
    "withAudio": false
   },
   {
    "kind": "audio",
    "src": "models/B529-ref1.wav",
    "gain": 0.8128,
    "name": [
     "Voice",
     "音色"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B529-ours.mp4",
    "poster": "models/B529-ours.jpg",
    "seconds": 8.0,
    "gain": 0.8128,
    "prompt": "subject_definitions:\n<Subject 1> is the young adult woman in the target video, replacing the man in <Video 1>. She has an oval face, straight eyebrows, almond-shaped eyes, a small nose, high cheekbones, a soft jaw, and faint freckles across the nose bridge. She has a high hairline, long wavy dark brown hair with a center parting, and a clean-shaven face. She wears a casual denim jacket with a buttoned collar over a plain white t-shirt.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The original male subject is replaced by <Subject 1>, a young adult woman with long wavy dark brown hair and a denim jacket. The scene maintains the original framing and action sequence, with <Subject 1> (S1) delivering a single line of dialogue using the voice timbre from <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance is fully applied to the subject, replacing the original male figure while maintaining the original position and action.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure, camera framing, and temporal pacing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video presents a realistic cinematic style with soft, warm indoor lighting and a muted color palette.\n[Shot 1] The scene opens in a traditional interior with dark wooden lattice windows and a carved wooden pillar visible on the left. <Subject 1>, the young adult woman with long wavy dark brown hair, a center parting, and a denim jacket over a white t-shirt, is positioned in the center of the frame. From 0.000 to 3.500 seconds, <Subject 1> looks downward with a contemplative expression, her head slightly bowed. At 4.000 seconds, she begins to lift her head, her gaze shifting forward. From 5.000 to 8.000 seconds, <Subject 1> (S1) looks directly ahead with a serious expression. At 5.72 seconds, <Subject 1> (S1) begins to speak, using the voice timbre referenced from <Audio 1>, and says, <d>[Chinese] 先生是赞成我上书.</d> from 5.72 to 8.00 seconds. Her mouth moves in sync with the dialogue as she maintains her forward gaze. The shot remains static throughout, ending at 8.000 seconds with <Subject 1> holding her final expression.\n\noverall_soundscape:\nQuiet indoor room tone consistent with a traditional interior setting.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B529-h3.mp4",
    "poster": "models/B529-h3.jpg",
    "seconds": 8.0,
    "gain": 0.7852
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B529-seedance_2_0.mp4",
    "poster": "models/B529-seedance_2_0.jpg",
    "seconds": 8.1,
    "gain": 0.4677
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B529-seedance_2_5.mp4",
    "poster": "models/B529-seedance_2_5.jpg",
    "seconds": 7.71,
    "gain": 0.8511
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B529-kling_v4.mp4",
    "poster": "models/B529-kling_v4.jpg",
    "seconds": 8.04,
    "gain": 0.3846
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B529-wan_3_0.mp4",
    "poster": "models/B529-wan_3_0.jpg",
    "seconds": 8.03,
    "gain": 0.4732
   }
  ],
  "listenHint": [
   "The voice sample is a greeting and a suggestion to talk things over. The woman looks up and asks about submitting a petition. Listen for the new words “赞成我上书”.",
   "参考录音里，女声打过招呼后提议一起商量。成片中，她抬头问对方是否赞成上书。可以对听“赞成我上书”这几个字。"
  ],
  "cue": [
   "cross",
   5.2
  ],
  "focus": [
   "Cross-pair voice",
   "参考音色说新台词"
  ]
 },
 {
  "id": "B64",
  "slug": "listener",
  "tab": [
   "Off-Screen Speech",
   "画外说话人控制"
  ],
  "guide": [
   "The voice comes from the other end of the call. Watch the man’s lips as he glances up from the monitor and then looks down again.",
   "说话的是电话另一头的人。男子从屏幕前抬眼，再垂下视线时，留意他有没有跟着开口。"
  ],
  "at": 1.67,
  "refs": [
   {
    "kind": "image",
    "src": "models/B64-ref0.webp",
    "name": [
     "Portrait",
     "人像"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B64-ours.mp4",
    "poster": "models/B64-ours.jpg",
    "seconds": 14.38,
    "gain": 0.3846,
    "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>.\n\nsummary:\n[reference generation] The target video shows <Subject 1> seated at a wooden desk in a formal wood-paneled room, holding a phone to his right ear and maintaining a serious, focused expression while a black monitor with an attached microphone sits in front of him.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained.\n\ndetailed_description:\nThe target video uses a realistic, static observational style with warm indoor lighting and a formal interior atmosphere.\n[Shot 1] A steady medium shot frames <Subject 1>, whose appearance follows <Picture 1>, seated at a wooden desk in a formal room with wood paneling and a row of chairs behind him. He holds a black phone to his right ear with his right hand, his face turned slightly downward and to the left, his expression serious and focused. In front of him on the desk is a black monitor with a microphone attached. Throughout the shot, the camera remains fixed, capturing his upper body and the surrounding environment without movement. <Subject 1> stays largely still, occasionally shifting his gaze slightly while maintaining the serious expression, and the room remains quiet and motionless for the full duration.\n\nDuring this shot, the spoken exchange accompanies the visual actions in the following order:\nThe off-screen speaker (S1) says in an off-screen voiceover: <d>[Chinese] 我觉得你会是一个好父亲,所以,我决定撤销起诉.希望你记得你在台上的承诺,否则,我随时可以带走嘉嘉.</d> The visible people do not lip-sync this off-screen line.\n\noverall_soundscape:\nA quiet, still indoor room tone with no distinct physical sound events.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B64-h3.mp4",
    "poster": "models/B64-h3.jpg",
    "seconds": 14.38,
    "gain": 0.4677
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B64-seedance_2_0.mp4",
    "poster": "models/B64-seedance_2_0.jpg",
    "seconds": 14.08,
    "gain": 0.7852
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B64-seedance_2_5.mp4",
    "poster": "models/B64-seedance_2_5.jpg",
    "seconds": 14.05,
    "gain": 0.7328
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B64-kling_v4.mp4",
    "poster": "models/B64-kling_v4.jpg",
    "seconds": 14.04,
    "gain": 0.3981
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B64-wan_3_0.mp4",
    "poster": "models/B64-wan_3_0.jpg",
    "seconds": 14.03,
    "gain": 0.6683
   }
  ],
  "focus": [
   "Silent listener on screen",
   "画面内人物静默"
  ]
 },
 {
  "id": "B511",
  "slug": "pause",
  "tab": [
   "Cross-Lingual Voice",
   "跨语言音色迁移"
  ],
  "guide": [
   "The left voice sample is in Mandarin. Listen for the first Korean word, “어머니”, after the pause. Watch who looks up at the end.",
   "先听左侧的普通话参考。留意女子何时说出韩语“어머니”，再看她片尾有没有回望同伴。"
  ],
  "at": 0.17,
  "refs": [
   {
    "kind": "video",
    "src": "models/B511-ref0.mp4",
    "poster": "models/B511-ref0.jpg",
    "name": [
     "Source · silent",
     "原片 · 无声"
    ],
    "seconds": 8.0,
    "withAudio": false
   },
   {
    "kind": "audio",
    "src": "models/B511-ref1.wav",
    "gain": 0.5495,
    "name": [
     "Voice · left",
     "左侧音色"
    ]
   },
   {
    "kind": "audio",
    "src": "models/B511-ref2.wav",
    "gain": 1.2445,
    "name": [
     "Voice · right",
     "右侧音色"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B511-ours.mp4",
    "poster": "models/B511-ours.jpg",
    "seconds": 8.0,
    "gain": 0.2985,
    "prompt": "subject_definitions:\n<Subject 1> is the 55-year-old woman with chin-length blonde hair, light skin, a round face, and a textured grey cardigan, replacing the man with short black hair and a dark collared shirt on the left side of the frame in <Video 1>.\n<Subject 2> is the 30-year-old man with thick curly dark brown hair, tanned skin, a square jawline, and a bright yellow polo shirt, replacing the woman with shoulder-length black hair and bangs on the right side of the frame in <Video 1>.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n<Audio 2> is the available voice-timbre reference for <Subject 2>, who has no scheduled speech in this clip.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. It replaces the original male figure on the left with <Subject 1> and the original female figure on the right with <Subject 2>, maintaining the original close-up framing and emotional interaction. <Subject 1> delivers two lines of dialogue using the voice timbre from <Audio 1>, while <Subject 2> remains a silent listener. <Audio 2> is available for <Subject 2> but is not used because that subject has no spoken line.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the target appearance of the 55-year-old blonde woman in a grey cardigan is applied to the left-side position of the source video.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the target appearance of the 30-year-old man in a yellow polo shirt is applied to the right-side position of the source video.\n<Video 1> (framing and temporal structure): fully_preserved - the original camera angle, subject placement, and 8.0-second duration are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n<Audio 2>: reference - supplied for <Subject 2> but not used in this clip because the subject remains silent.\n\ndetailed_description:\nThe target video uses a realistic, cinematic drama style with soft, diffused indoor lighting and a shallow depth of field.\n[Shot 1] The scene opens in a static medium close-up. <Subject 1>, the 55-year-old woman with chin-length blonde hair and a textured grey cardigan, is positioned on the left side of the frame, facing slightly toward the right. <Subject 2>, the 30-year-old man with thick curly dark brown hair and a bright yellow polo shirt, is positioned on the right side of the frame, shown in profile and looking downward. The background is a soft-focus interior with white and red vertical elements. From 0.000 to 3.72 seconds, <Subject 1> maintains a somber expression, blinking slowly and looking down with a heavy gaze. At 3.72 seconds, <Subject 1> (S1) begins to speak, her mouth moving in a gentle, conversational manner. From 3.72 to 5.34 seconds, <Subject 1> (S1) says, <d>[Korean] 어머니많이서운하시겠다.</d> using the voice timbre referenced from <Audio 1>. <Subject 2> remains still, his head bowed in a listening posture. From 5.34 to 6.76 seconds, <Subject 1> pauses, her expression remaining serious and her gaze fixed downward. At 6.76 seconds, <Subject 1> (S1) resumes speaking. From 6.76 to 8.00 seconds, <Subject 1> (S1) says, <d>[Korean] 너걱정많이하실텐데.</d> The video concludes at 8.00 seconds with <Subject 1> finishing her line and <Subject 2> maintaining his silent, downward-facing posture.\n\noverall_soundscape:\nA quiet, neutral indoor room tone provides the background for the scene, with no significant ambient sounds or physical effects.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B511-h3.mp4",
    "poster": "models/B511-h3.jpg",
    "seconds": 8.0,
    "gain": 0.8035
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B511-seedance_2_0.mp4",
    "poster": "models/B511-seedance_2_0.jpg",
    "seconds": 8.1,
    "gain": 0.4169
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B511-seedance_2_5.mp4",
    "poster": "models/B511-seedance_2_5.jpg",
    "seconds": 7.71,
    "gain": 1.2162
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B511-kling_v4.mp4",
    "poster": "models/B511-kling_v4.jpg",
    "seconds": 8.04,
    "gain": 0.302
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B511-wan_3_0.mp4",
    "poster": "models/B511-wan_3_0.jpg",
    "seconds": 8.03,
    "gain": 0.389
   }
  ],
  "listenHint": [
   "Both samples are Mandarin greetings. Only the woman on the left speaks in this scene. The prompt places the start of her Korean dialogue at 3.72 seconds and her second sentence at 6.76 seconds. The man listens throughout.",
   "两份音色参考都是普通话问候。成片中只有左侧女子说韩语，提示要求她在 3.72 秒和 6.76 秒分别开口。右侧男子全程倾听。"
  ],
  "cue": [
   "cross",
   1.8
  ],
  "focus": [
   "Mandarin to Korean",
   "普通话到韩语"
  ]
 },
 {
  "id": "B151",
  "slug": "bridge",
  "tab": [
   "Two-Person Recast",
   "双人换角"
  ],
  "guide": [
   "Match both men to the portraits by their hair and shirts. Watch the man in the white T-shirt look up to reply.",
   "对照两张人像看发型和衣服，再看右侧穿白色印花上衣的男子抬头接话，左侧男子停下来听。"
  ],
  "at": 4.65,
  "refs": [
   {
    "kind": "image",
    "src": "models/B151-ref0.webp",
    "name": [
     "Portrait · left",
     "左侧人像"
    ]
   },
   {
    "kind": "image",
    "src": "models/B151-ref1.webp",
    "name": [
     "Portrait · right",
     "右侧人像"
    ]
   },
   {
    "kind": "video",
    "src": "models/B151-ref2.mp4",
    "poster": "models/B151-ref2.jpg",
    "name": [
     "Reference video",
     "参考视频"
    ],
    "seconds": 10.13,
    "withAudio": false
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B151-ours.mp4",
    "poster": "models/B151-ours.jpg",
    "seconds": 10.13,
    "gain": 0.263,
    "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>. His visual performance is provided by the left performer in <Video 1>.\n<Subject 2> is the person whose appearance is defined by <Picture 2>. His visual performance is provided by the right performer in <Video 1>.\n<Subject 3> is a dark night background with a blurred horizontal bridge structure, warm illuminated pillars, and scattered out-of-focus bokeh lights in green, red, and blue, depicted in the text description.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video reproduces <Video 1>'s single continuous medium two-shot with <Subject 1> on the left and <Subject 2> on the right against <Subject 3>. <Subject 1> speaks first while <Subject 2> looks down, then <Subject 2> lifts his gaze and replies, continuing the exchange with direct eye contact.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 1> are retained. The task retains the profile orientation. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the identity and appearance defined by <Picture 2> are retained. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 3> (appears in [Shot 1]): fully_preserved - the blurred night bridge with bokeh lights remains the consistent background across all segments.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video is a live-action cinematic night scene with shallow depth of field, warm bokeh background lighting, and a steady medium two-shot framing.\n[Shot 1] Following <Video 1>'s single continuous medium two-shot, a night exterior set against <Subject 3> places the blurred horizontal bridge structure and scattered bokeh lights across the background. <Subject 1> stands on the left in profile facing right, slightly closer to the camera, while <Subject 2> stands on the right facing forward with his head slightly turned toward <Subject 1>; the two figures remain separated by a small gap and are framed from the chest up. The framing keeps the left figure's profile and the right figure's front-facing torso balanced across the frame, with the bridge structure running horizontally behind them. From the opening through the middle of the shot, <Subject 1> keeps his gaze fixed on <Subject 2> with his mouth slightly open as he speaks, while <Subject 2> initially looks downward with a subdued expression. The left figure's head remains nearly still while he speaks, and the right figure's shoulders remain relaxed as he listens. <Subject 1> (S1) says: <d>[Chinese] 就是不知道怎么跟你开口.</d> As the line ends, <Subject 1> closes his mouth and continues watching <Subject 2>; <Subject 2> remains looking down, then gradually lifts his gaze toward <Subject 1>, his eyes shifting and his mouth opening as he responds. <Subject 2> (S2) replies: <d>[Chinese] 你爸还蛮好的.</d> He holds direct eye contact with <Subject 1> and continues, <Subject 2> (S2): <d>[Chinese] 你还记不记得多久没有和他一起通宵打游戏了?</d> while <Subject 1> listens with his gaze fixed on him. The camera holds a static medium two-shot with minimal movement, keeping both figures in clear focus against the softly defocused background lights. The camera does not zoom, pan, or cut; primarily the performers' heads and mouths move. By the late portion of the shot, both men face each other with engaged expressions and open mouths, maintaining direct eye contact as their exchange continues.\n\noverall_soundscape:\nQuiet outdoor night ambience with a faint, low-level environmental hum and open-air spatial character beneath the dialogue.\n\nnon_diegetic_music:\nA slow, sparse solo piano melody plays softly in the background, with sustained, melancholic notes creating a reflective and tender mood."
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B151-h3.mp4",
    "poster": "models/B151-h3.jpg",
    "seconds": 10.13,
    "gain": 0.3055
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B151-seedance_2_0.mp4",
    "poster": "models/B151-seedance_2_0.jpg",
    "seconds": 10.08,
    "gain": 1.3964
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B151-seedance_2_5.mp4",
    "poster": "models/B151-seedance_2_5.jpg",
    "seconds": 10.08,
    "gain": 1.0593
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B151-kling_v4.mp4",
    "poster": "models/B151-kling_v4.jpg",
    "seconds": 10.04,
    "gain": 0.6683
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B151-wan_3_0.mp4",
    "poster": "models/B151-wan_3_0.jpg",
    "seconds": 10.03,
    "gain": 0.6918
   }
  ],
  "focus": [
   "Dialogue motion transfer",
   "对话动作迁移"
  ]
 },
 {
  "id": "B115",
  "slug": "advice",
  "tab": [
   "Facial Motion Transfer",
   "面部动作迁移"
  ],
  "guide": [
   "Match the speaker on the right to the portrait. Watch her eyebrows and lips as she says “以自我世界为中心” and pauses.",
   "对照人像看右侧说话的人。留意她说“以自我世界为中心”时的眉眼和口型，以及说完第一句后的停顿。"
  ],
  "at": 3.74,
  "refs": [
   {
    "kind": "image",
    "src": "models/B115-ref0.webp",
    "name": [
     "Portrait",
     "人像"
    ]
   },
   {
    "kind": "video",
    "src": "models/B115-ref1.mp4",
    "poster": "models/B115-ref1.jpg",
    "name": [
     "Reference video",
     "参考视频"
    ],
    "seconds": 6.58,
    "withAudio": false
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B115-ours.mp4",
    "poster": "models/B115-ours.jpg",
    "seconds": 6.58,
    "gain": 0.1928,
    "prompt": "subject_definitions:\n<Subject 1> is the person whose appearance is defined by <Picture 1>. Her speaking actions, expressions, gaze, and head movements come from the right-side performer in <Video 1>.\n<Subject 2> is the blurred foreground woman in the left foreground, with long brown hair and a light-blue garment, seen from behind/side; her placement, orientation, and still listening posture correspond to the left foreground figure in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video is a single medium close-up in which <Subject 1> speaks to <Subject 2>. <Subject 1>'s appearance comes from <Picture 1>, while her speaking actions, gaze, expression shifts, and head movements follow the right-side performer in <Video 1>; <Subject 2>'s placement and orientation follow the left foreground figure in <Video 1>. The shot reproduces <Video 1>'s over-the-shoulder composition, framing, viewpoint, and pacing.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the appearance defined by <Picture 1> is retained. The mapped speaking actions, gaze, expression shifts, and head movements are reproduced. The subject follows the actions, expressions, gaze, and interactions of its assigned source performer in <Video 1>, as specified shot by shot below.\n<Subject 2> (appears in [Shot 1]): fully_preserved - the blurred foreground woman's target appearance, left-foreground placement, profile orientation, and still listening posture are retained.\n<Video 1> (whole-video framing, camera movement, cuts, and temporal pacing): fully_preserved - the structural sequence specified in detailed_description is followed, while target appearances are defined independently.\n\ndetailed_description:\nThe target video is live-action, cinematic, with warm indoor lighting and a shallow depth of field.\n[Shot 1] The shot opens as a static medium close-up over the shoulder, reproducing <Video 1>'s composition: <Subject 1> is seated on the right side of the frame, while <Subject 2> occupies the left foreground as a blurred profile, and the background remains softly out of focus with green foliage and warm interior lighting. Her posture stays upright and contained, with no hand or object movement. Her hands remain outside the frame. The blurred foreground figure's brown hair and shoulder edge the left side of the frame, creating depth without drawing focus. The out-of-focus foliage and warm wall lights remain unchanged, keeping the spatial relationship constant. The background foliage and wall lights stay fixed in the same positions. The warm lighting remains consistent on her face, and the shallow focus keeps the foreground and background separate. <Subject 1> begins with her gaze lowered, then lifts her eyes toward <Subject 2>, her brows drawing together into mild concern. She keeps her shoulders and torso still, with only small head movements accompanying her speech. <Subject 1> (S1) speaks, her mouth opening and closing with visible articulation, <d>[Chinese] 他现在正处在一个以自我世界为中心的年纪.</d> During the first line, her eyes remain fixed on <Subject 2>, and her head tilts slightly as the sentence unfolds. After the first line, she pauses with her lips slightly parted, maintaining her fixed gaze on <Subject 2>. <Subject 2> remains motionless in the foreground, listening, with no visible response. The foreground figure's head and shoulder remain in the same position, preserving the over-the-shoulder relationship. <Subject 1> (S1) then speaks again, <d>[Chinese] 你们的相处模式现在是这.</d> Her expression stays concerned, her eyes remain directed at <Subject 2>, and her head shifts subtly with the cadence of the words. The camera holds a static shot throughout, preserving the same framing, viewpoint, and pacing as <Video 1> while using <Subject 1>'s referenced appearance and the target's indoor setting. No zoom, pan, tilt, or cut occurs. The single continuous take ends with the same over-the-shoulder arrangement.\n\noverall_soundscape:\nQuiet indoor ambience with faint, indistinct background chatter and subtle room tone.\n\nnon_diegetic_music:\nA gentle, slow piano melody plays softly in the background, with sparse notes and a low, steady dynamic."
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B115-h3.mp4",
    "poster": "models/B115-h3.jpg",
    "seconds": 6.58,
    "gain": 0.2818
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B115-seedance_2_0.mp4",
    "poster": "models/B115-seedance_2_0.jpg",
    "seconds": 7.1,
    "gain": 0.3548
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B115-seedance_2_5.mp4",
    "poster": "models/B115-seedance_2_5.jpg",
    "seconds": 7.07,
    "gain": 0.5754
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B115-kling_v4.mp4",
    "poster": "models/B115-kling_v4.jpg",
    "seconds": 7.04,
    "gain": 0.2917
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B115-wan_3_0.mp4",
    "poster": "models/B115-wan_3_0.jpg",
    "seconds": 7.04,
    "gain": 0.7413
   }
  ],
  "focus": [
   "Speaker recasting",
   "说话人换角"
  ]
 },
 {
  "id": "B525",
  "slug": "question",
  "tab": [
   "Male Voice Transfer",
   "男声音色迁移"
  ],
  "guide": [
   "The sample is a greeting. Listen for the same voice asking where he will go next. Compare the dip of the head with the source at 4 seconds.",
   "参考男声在打招呼，成片改问“那他下一步去哪儿”。对照无声原片，看约 4 秒时低头的幅度。"
  ],
  "at": 1.24,
  "refs": [
   {
    "kind": "video",
    "src": "models/B525-ref0.mp4",
    "poster": "models/B525-ref0.jpg",
    "name": [
     "Source · silent",
     "原片 · 无声"
    ],
    "seconds": 8.0,
    "withAudio": false
   },
   {
    "kind": "audio",
    "src": "models/B525-ref1.wav",
    "gain": 0.871,
    "name": [
     "Voice",
     "音色"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B525-ours.mp4",
    "poster": "models/B525-ours.jpg",
    "seconds": 8.0,
    "gain": 0.5821,
    "prompt": "subject_definitions:\n<Subject 1> is the older adult man in the target video, replacing the original woman. He has an oval face, thick straight eyebrows, deep-set narrow eyes, a prominent hooked nose, high prominent cheekbones, a strong square jaw, and a distinct vertical scar on the left cheek. He has a receding hairline with short wavy hair, side parting, predominantly dark brown with significant grey at the temples, and a thick, well-groomed full beard. He wears a simple dark green cotton dress shirt with a standard collar, worn under a heavy brown wool cardigan.\n<Video 1> is the source video to be edited; only its visual track is supplied.\n<Audio 1> is the voice-timbre reference for <Subject 1> (S1); the reference recording’s words are not copied.\n\nsummary:\n[video editing + audio reference] The target video is an edited version of <Video 1>. The original woman is replaced by <Subject 1>, an older adult man with a full beard and a brown wool cardigan, who sits in the same indoor setting and speaks a single line of dialogue using the voice timbre from <Audio 1>.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - the older adult man's facial features, beard, hair, and clothing are retained as defined.\n<Video 1> (cut and pacing structure): fully_preserved - the single-shot structure, camera framing, and temporal pacing of the source video are retained.\n<Audio 1>: reference - its timbre guides <Subject 1>’s scheduled speech without copying the reference signal.\n\ndetailed_description:\nThe target video uses a realistic cinematic style with soft, natural indoor lighting and a neutral color palette.\n[Shot 1] The scene opens in a quiet indoor room. <Subject 1>, the older adult man with a full beard, receding hairline, and a brown wool cardigan over a dark green shirt, is seated on a sofa with a patterned grey cover. To his left, a wooden side table holds a large brown ceramic pot. The camera remains static in a medium shot, framing <Subject 1> from the chest up. From 0.000 to 5.88 seconds, <Subject 1> sits with a calm, contemplative expression, his gaze directed slightly downward and to the left, his head tilted slightly. At 5.88 seconds, <Subject 1> (S1), using the voice timbre of <Audio 1>, begins to speak, his mouth moving as he says, <d>[Chinese] 那他下一步去哪儿.</d> His expression remains serious and focused during the speech. The line concludes at 7.72 seconds. From 7.72 to 8.0 seconds, <Subject 1> holds his final pose, his mouth closed and his gaze steady, as the video ends.\n\noverall_soundscape:\nQuiet indoor room tone continues throughout the video.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B525-h3.mp4",
    "poster": "models/B525-h3.jpg",
    "seconds": 8.0,
    "gain": 0.8414
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B525-seedance_2_0.mp4",
    "poster": "models/B525-seedance_2_0.jpg",
    "seconds": 8.1,
    "gain": 0.6457
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B525-seedance_2_5.mp4",
    "poster": "models/B525-seedance_2_5.jpg",
    "seconds": 7.71,
    "gain": 0.7244
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B525-kling_v4.mp4",
    "poster": "models/B525-kling_v4.jpg",
    "seconds": 8.04,
    "gain": 0.3802
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B525-wan_3_0.mp4",
    "poster": "models/B525-wan_3_0.jpg",
    "seconds": 8.03,
    "gain": 0.7244
   }
  ],
  "listenHint": [
   "The sample begins with a greeting. The question “那他下一步去哪儿” is new. The description specifies a downward gaze to the left, while the silent source starts with a look to the right before the head dips.",
   "音色参考是一段问候，没有“那他下一步去哪儿”这句。文字描述要求视线朝左下方，原片则先看向画面右侧再低头。这里对照原片看动作。"
  ],
  "cue": [
   "cross",
   5.5
  ],
  "focus": [
   "New speaker & script",
   "更换人物和台词"
  ]
 },
 {
  "id": "B170",
  "slug": "window",
  "tab": [
   "Gesture Transfer",
   "手势迁移"
  ],
  "guide": [
   "Compare the caller with the portrait. Watch how she holds the phone and folds her other arm as she says “我马上下来”.",
   "对照人像看接电话的人。听到“我马上下来”时，留意她拿手机的方式和另一只手臂的位置。"
  ],
  "at": 2.54,
  "refs": [
   {
    "kind": "image",
    "src": "models/B170-ref0.webp",
    "name": [
     "Portrait",
     "人像"
    ]
   },
   {
    "kind": "video",
    "src": "models/B170-ref1.mp4",
    "poster": "models/B170-ref1.jpg",
    "name": [
     "Reference video",
     "参考视频"
    ],
    "seconds": 6.58,
    "withAudio": false
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B170-ours.mp4",
    "poster": "models/B170-ours.jpg",
    "seconds": 6.58,
    "gain": 0.2455,
    "prompt": "subject_definitions:\n<Subject 1> is the woman in <Picture 1>, whose whole-person appearance is defined by that single reference image. The subject’s motion, expressions, and timing follow the sole mapped performer in <Video 1>.\n<Video 1> is the silent source of the whole-video framing, camera movement, shot structure, and temporal pacing.\n\nsummary:\n[reference generation] The target video is a single continuous indoor shot of <Subject 1> making a phone call beside a tall window and bookshelf. <Picture 1> defines <Subject 1>'s whole-person appearance, while <Video 1> transfers the phone-call performance—posture, eyeline, expression, pauses, and speaking rhythm—to <Subject 1> throughout the static shot.\n\nretention_analysis:\n<Subject 1> (appears in [Shot 1]): fully_preserved - <Subject 1>'s whole-person appearance from <Picture 1> is retained throughout [Shot 1]. Performance from the mapped source performer in <Video 1>: the phone-call posture, phone-to-ear gesture, crossed-arm stance, attentive eyeline, listening pauses, and conversational pacing are transferred to <Subject 1>, while the reference performer's appearance and environment are not retained.\n<Video 1> (whole-video camera and temporal structure): fully_preserved - the camera framing, continuous shot structure, and temporal pacing specified in detailed_description are followed.\n\ndetailed_description:\nThe target video is live-action, cinematic, and naturalistic, with a quiet daylit interior and a static medium composition.\n[Shot 1] A medium shot frames <Subject 1> standing indoors beside a tall window, with a wooden bookshelf in the right foreground. <Subject 1> appears exactly as defined by <Picture 1>. Cool daylight enters through the window behind her, illuminating her profile and the side of her face. On the right foreground shelves, upright books, framed photographs, and a small dark object are visible. To her left, a white record player sits on a wooden chest beneath a green desk lamp, and a hazy city skyline is visible through the window glass. Following the performance reference in <Video 1>, <Subject 1> (S1) keeps her left arm folded across her midsection while her right hand holds a dark smartphone to her ear. Her expression is attentive, lips slightly parted as she listens and responds into the phone. She speaks into the phone in a clear, conversational tone: <d>[Chinese] 雨涵.</d> She keeps the phone pressed to her ear, her gaze directed off toward the window as she waits for the reply. Her expression shifts subtly when she continues speaking, her voice carrying a note of mild surprise: <Subject 1> (S1): <d>[Chinese] 哦,你到了.</d> Her posture remains unchanged, arm still crossed, as the call continues in the quiet daylit room. She speaks again, her delivery quickening slightly as she finishes her reply: <Subject 1> (S1): <d>[Chinese] 好好,我马上下来,你等我一下啊.</d> She maintains the phone at her ear, keeps her gaze toward the window, and remains in the same stance as the scene ends. The camera holds a static shot on her throughout, with no movement.\n\noverall_soundscape:\nA quiet indoor room tone with faint, low-level ambient noise and subtle physical sounds such as slight fabric rustling continues throughout.\n\nnon_diegetic_music:\nN/A"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B170-h3.mp4",
    "poster": "models/B170-h3.jpg",
    "seconds": 6.58,
    "gain": 0.3428
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B170-seedance_2_0.mp4",
    "poster": "models/B170-seedance_2_0.jpg",
    "seconds": 7.1,
    "gain": 0.3715
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B170-seedance_2_5.mp4",
    "poster": "models/B170-seedance_2_5.jpg",
    "seconds": 7.07,
    "gain": 0.7079
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B170-kling_v4.mp4",
    "poster": "models/B170-kling_v4.jpg",
    "seconds": 7.04,
    "gain": 0.26
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B170-wan_3_0.mp4",
    "poster": "models/B170-wan_3_0.jpg",
    "seconds": 7.04,
    "gain": 0.4519
   }
  ],
  "focus": [
   "Hand and arm motion",
   "手持电话动作"
  ]
 },
 {
  "id": "B596",
  "slug": "woodland",
  "tab": [
   "Background Swap",
   "背景替换"
  ],
  "guide": [
   "Play the source to hear the Korean dialogue. In the woods, check who looks down at the brochure at 2 seconds and up to the right at 4.",
   "点击原片听韩语对白。换成树林后，留意两人是否在第 2 秒一起低头看宣传册，第 4 秒一起看向右边。"
  ],
  "at": 2.12,
  "refs": [
   {
    "kind": "video",
    "src": "models/B596-ref0.mp4",
    "poster": "models/B596-ref0.jpg",
    "name": [
     "Source · with audio",
     "原片 · 带声音"
    ],
    "seconds": 8.0,
    "withAudio": true,
    "gain": 2.2646
   },
   {
    "kind": "image",
    "src": "models/B596-ref1.jpg",
    "name": [
     "Background",
     "背景参考"
    ]
   }
  ],
  "videos": [
   {
    "id": "ours",
    "name": "LiveHuman-Omni",
    "file": "models/B596-ours.mp4",
    "poster": "models/B596-ours.jpg",
    "seconds": 8.0,
    "gain": 1.9953,
    "prompt": "subject_definitions:\n<Video 1> is the source shot. Its foreground includes both people, their existing walking and pointing motions, and the brochure they handle.\n<Picture 1> defines the replacement background: a narrow grassy path, irregular tree trunks, and an opening beyond the trees.\n<Audio 1> is the original synchronized soundtrack of <Video 1>.\n\nsummary:\n[video editing + audio reuse] Replace the background in <Video 1> with the environment shown in <Picture 1>.\n\nretention_analysis:\n<Video 1>: partially_preserved - retain the people, their appearance, clothing, motion, expressions, interaction, handled objects, shot timing, camera angle and motion, and the original lighting. Replace the environment behind the foreground.\n<Picture 1>: attribute_transfer - use its structures, furnishings, materials, and spatial layout as the new environment.\n<Audio 1>: fully_copy - retain the complete original soundtrack, synchronized to the original performance.\n\ndetailed_description:\n[Shot 1] Keep both people, their existing walking and pointing motions, and the brochure they handle at the original positions and scale throughout the shot. Reproject the background from <Picture 1> to follow the camera in <Video 1>: keep the original camera height, viewing direction, perspective, framing, and camera movement. Light the replacement environment using <Video 1> as the lighting reference. Match its light direction, intensity, color temperature, and shadow character, including any changes over time. Preserve the source lighting on the foreground. Maintain natural occlusion and clean edges around moving people and props. Preserve the original duration and speaking motions.\n\noverall_soundscape:\nKeep the speech, ambience, and effects in <Audio 1> at their original timing.\n\nnon_diegetic_music:\nKeep any music already present in <Audio 1>.\n"
   },
   {
    "id": "h3",
    "name": "H3-Base",
    "file": "models/B596-h3.mp4",
    "poster": "models/B596-h3.jpg",
    "seconds": 8.0,
    "gain": 2.4266
   },
   {
    "id": "seedance_2_0",
    "name": "Seedance 2.0",
    "file": "models/B596-seedance_2_0.mp4",
    "poster": "models/B596-seedance_2_0.jpg",
    "seconds": 8.06,
    "gain": 2.3174
   },
   {
    "id": "seedance_2_5",
    "name": "Seedance 2.5",
    "file": "models/B596-seedance_2_5.mp4",
    "poster": "models/B596-seedance_2_5.jpg",
    "seconds": 7.71,
    "gain": 2.138
   },
   {
    "id": "kling_v4",
    "name": "Kling 4.0",
    "file": "models/B596-kling_v4.mp4",
    "poster": "models/B596-kling_v4.jpg",
    "seconds": 8.04,
    "gain": 0.631
   },
   {
    "id": "wan_3_0",
    "name": "Wan 3.0",
    "file": "models/B596-wan_3_0.mp4",
    "poster": "models/B596-wan_3_0.jpg",
    "seconds": 8.03,
    "gain": 1.9275
   }
  ],
  "focus": [
   "Original audio retained",
   "保留原声"
  ]
 }
];
