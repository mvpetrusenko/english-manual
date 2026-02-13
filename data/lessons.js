/**
 * Lesson content by level. Each level has 4 lessons with 7 sections.
 * Sections: read, speaking, listen, grammarRule, grammarExercises, writing, homework.
 */
window.LESSONS = {
  a1: [
    {
      id: 1,
      title: 'About me',
      read: {
        title: 'About me',
        text: 'Hello! My name is Tom. I am 20 years old. I live in London. I am a student.',
        questions: ['What is his name?', 'How old is he?', 'Where does he live?', 'Is he a student?']
      },
      speaking: { description: 'Listen to the model and practise the dialogue. Record yourself answering the same questions about you.', audioLabel: 'Play audio: "About me" dialogue', recordLabel: 'Record your answer' },
      listen: { description: 'Listen to the audio and complete the tasks below.', audioLabel: 'Listen: Introduction', tasks: ['Tick the information you hear.', 'Choose the correct option.', 'Write the missing words.'] },
      grammarRule: { title: 'Verb "to be" (present simple)', lines: ['I am / I\'m — You are / You\'re — He/She/It is / He\'s, She\'s, It\'s', 'We are / We\'re — They are / They\'re'], example: 'I am a student. She is from London.' },
      grammarExercises: { description: 'Complete the sentences with the correct form of "to be".', exercises: [{ sentence: 'I _____ a student.', placeholder: 'am / is / are' }, { sentence: 'She _____ from London.', placeholder: 'am / is / are' }, { sentence: 'They _____ my friends.', placeholder: 'am / is / are' }] },
      writing: { description: 'Write a short paragraph about yourself (name, age, where you live, job or studies).', placeholder: 'Write about yourself here...' },
      homework: { description: 'Complete before the next lesson.', items: ['Review the "to be" forms and the reading text.', 'Write 5 sentences about a friend or family member.', 'Practise the dialogue from the Speaking section.'] }
    },
    {
      id: 2,
      title: 'Daily routine',
      read: {
        title: 'My day',
        text: 'I get up at 7 o\'clock. I have breakfast at half past seven. I go to work at 8. I finish work at 5 and I have dinner at 7. I go to bed at 10.',
        questions: ['What time does he get up?', 'When does he have breakfast?', 'What time does he go to work?', 'When does he go to bed?']
      },
      speaking: { description: 'Describe your typical day. Use the text as a model.', audioLabel: 'Play audio: "Daily routine"', recordLabel: 'Record your routine' },
      listen: { description: 'Listen and match the times to the activities.', audioLabel: 'Listen: A day in the life', tasks: ['Match the time to the activity.', 'True or false.', 'Fill in the gaps.'] },
      grammarRule: { title: 'Present simple (I/you/we/they)', lines: ['I/You/We/They + base verb', 'I work. You live. We eat. They go.'], example: 'I get up at 7. They have lunch at 1.' },
      grammarExercises: { description: 'Choose the correct form.', exercises: [{ sentence: 'She _____ up at 6 every day.', placeholder: 'get / gets' }, { sentence: 'They _____ to the office by bus.', placeholder: 'go / goes' }, { sentence: 'We _____ dinner at 8.', placeholder: 'have / has' }] },
      writing: { description: 'Write about your daily routine (5–6 sentences).', placeholder: 'My daily routine...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn the present simple forms.', 'Write 5 sentences about someone else\'s routine.', 'Listen to the audio again.'] }
    },
    {
      id: 3,
      title: 'Family',
      read: {
        title: 'My family',
        text: 'I have a big family. I have two brothers and one sister. My mother is a teacher. My father is a doctor. We live in a house near the city.',
        questions: ['How many brothers does he have?', 'What is his mother\'s job?', 'What is his father\'s job?', 'Where do they live?']
      },
      speaking: { description: 'Talk about your family. How many people? What do they do?', audioLabel: 'Play audio: "My family"', recordLabel: 'Record about your family' },
      listen: { description: 'Listen to the family description.', audioLabel: 'Listen: Family tree', tasks: ['Draw or tick the family members you hear.', 'Answer the questions.', 'Complete the sentences.'] },
      grammarRule: { title: 'Possessive adjectives', lines: ['my, your, his, her, its, our, their', 'Used before a noun: my brother, her job, our house'], example: 'My sister is a student. Their house is big.' },
      grammarExercises: { description: 'Complete with the correct possessive.', exercises: [{ sentence: 'This is _____ book.', placeholder: 'my / your / his' }, { sentence: '_____ name is Anna.', placeholder: 'Her / His / Their' }, { sentence: 'We love _____ family.', placeholder: 'our / your / their' }] },
      writing: { description: 'Write a short text about your family (names, jobs, where you live).', placeholder: 'My family...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise possessive adjectives.', 'Write about a friend\'s family.', 'Prepare to present your family in the next lesson.'] }
    },
    {
      id: 4,
      title: 'At home',
      read: {
        title: 'My flat',
        text: 'I live in a small flat. There is a living room, a kitchen, and two bedrooms. There is a bathroom too. I have a sofa and a table in the living room. I like my flat because it is near the park.',
        questions: ['How many bedrooms are there?', 'What is in the living room?', 'Why does he like his flat?', 'Is there a bathroom?']
      },
      speaking: { description: 'Describe your home or your favourite room.', audioLabel: 'Play audio: "My home"', recordLabel: 'Record about your home' },
      listen: { description: 'Listen to someone describing their house.', audioLabel: 'Listen: A tour of the house', tasks: ['Tick the rooms you hear.', 'True or false.', 'Answer the questions.'] },
      grammarRule: { title: 'There is / There are', lines: ['There is + singular (There is a kitchen.)', 'There are + plural (There are two bedrooms.)'], example: 'There is a sofa. There are two chairs.' },
      grammarExercises: { description: 'Choose There is or There are.', exercises: [{ sentence: '_____ a table in the room.', placeholder: 'There is / There are' }, { sentence: '_____ three windows.', placeholder: 'There is / There are' }, { sentence: '_____ any milk?', placeholder: 'Is there / Are there' }] },
      writing: { description: 'Write about your home (rooms and what is in them).', placeholder: 'My home...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn There is/are and prepositions of place.', 'Draw a room and write 5 sentences about it.', 'Practise the dialogue.'] }
    }
  ],
  a2: [
    {
      id: 1,
      title: 'Shopping',
      read: {
        title: 'At the shop',
        text: 'Sarah is at the supermarket. She needs milk, bread, and some fruit. She is looking for a new bag too. The bags are expensive, so she is not sure. She asks the assistant for help.',
        questions: ['Where is Sarah?', 'What does she need?', 'Why is she not sure about the bag?', 'What does she do?']
      },
      speaking: { description: 'Role-play: customer and shop assistant. Ask for prices and decide what to buy.', audioLabel: 'Play audio: Shopping dialogue', recordLabel: 'Record your dialogue' },
      listen: { description: 'Listen to the conversation in a shop.', audioLabel: 'Listen: At the checkout', tasks: ['What did they buy?', 'What was the total price?', 'True or false.'] },
      grammarRule: { title: 'Countable and uncountable nouns', lines: ['Countable: a/an, many, few (apples, bags)', 'Uncountable: some, much, little (milk, bread)'], example: 'I need some milk. I want two apples.' },
      grammarExercises: { description: 'Choose some, any, many, or much.', exercises: [{ sentence: 'There isn\'t _____ milk left.', placeholder: 'some / any / many' }, { sentence: 'How _____ apples do you want?', placeholder: 'much / many / some' }, { sentence: 'I need _____ bread.', placeholder: 'a / some / many' }] },
      writing: { description: 'Write a short dialogue: you are buying 3 things in a shop.', placeholder: 'Customer: ... Assistant: ...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn countable/uncountable rules.', 'Write a shopping list and sentences.', 'Practise the dialogue.'] }
    },
    {
      id: 2,
      title: 'Past simple',
      read: {
        title: 'Last weekend',
        text: 'Last Saturday I went to the cinema with my friend. We watched a comedy. After that we had pizza for dinner. On Sunday I stayed at home. I read a book and listened to music.',
        questions: ['What did he do on Saturday?', 'What did they watch?', 'What did he do on Sunday?', 'Did he go out on Sunday?']
      },
      speaking: { description: 'Tell your partner what you did last weekend.', audioLabel: 'Play audio: Last weekend', recordLabel: 'Record your weekend' },
      listen: { description: 'Listen to someone talking about their holiday.', audioLabel: 'Listen: My holiday', tasks: ['Where did they go?', 'Put the events in order.', 'Answer the questions.'] },
      grammarRule: { title: 'Past simple (regular and irregular)', lines: ['Regular: verb + -ed (watched, stayed)', 'Irregular: go → went, have → had, read → read'], example: 'I went to the cinema. She watched a film.' },
      grammarExercises: { description: 'Use the past simple form.', exercises: [{ sentence: 'I _____ (go) to London last year.', placeholder: 'went / go / going' }, { sentence: 'She _____ (buy) a new phone.', placeholder: 'buyed / bought / buy' }, { sentence: 'They _____ (not see) the film.', placeholder: 'didn\'t see / didn\'t saw' }] },
      writing: { description: 'Write about what you did last weekend (6–8 sentences).', placeholder: 'Last weekend I...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn 10 irregular past forms.', 'Write about a past trip.', 'Listen to the audio again.'] }
    },
    {
      id: 3,
      title: 'Travel',
      read: {
        title: 'A trip to Paris',
        text: 'We travelled to Paris by train. The journey took three hours. We stayed in a hotel near the centre. We visited the Eiffel Tower and the Louvre. The weather was sunny. We ate croissants for breakfast every day.',
        questions: ['How did they travel?', 'How long was the journey?', 'What did they visit?', 'What was the weather like?']
      },
      speaking: { description: 'Describe a trip you made. Where, how, what you did.', audioLabel: 'Play audio: Travel experiences', recordLabel: 'Record your trip' },
      listen: { description: 'Listen to travel announcements and conversations.', audioLabel: 'Listen: At the station', tasks: ['Which platform? Which train?', 'Fill in the information.', 'True or false.'] },
      grammarRule: { title: 'Past simple questions and negatives', lines: ['Did + subject + base verb? (Did you go?)', 'Subject + didn\'t + base verb (I didn\'t see)'], example: 'Did you enjoy the trip? I didn\'t like the food.' },
      grammarExercises: { description: 'Make past simple questions or negatives.', exercises: [{ sentence: '_____ you _____ (visit) the museum?', placeholder: 'Did ... visit' }, { sentence: 'She _____ (not want) to go.', placeholder: 'didn\'t want' }, { sentence: 'Where _____ they _____ (stay)?', placeholder: 'did ... stay' }] },
      writing: { description: 'Write about a trip you remember (transport, place, activities).', placeholder: 'I travelled to...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise past simple questions.', 'Plan a dream trip and write 5 sentences.', 'Practise travel vocabulary.'] }
    },
    {
      id: 4,
      title: 'Food and drink',
      read: {
        title: 'At the restaurant',
        text: 'We went to an Italian restaurant last night. I had pasta and my friend had pizza. We ordered a bottle of water and some lemonade. The food was delicious. The waiter was very friendly. We left a tip.',
        questions: ['Where did they go?', 'What did the writer order?', 'What did they think of the food?', 'What did they leave?']
      },
      speaking: { description: 'Role-play: order food in a restaurant.', audioLabel: 'Play audio: At the restaurant', recordLabel: 'Record your order' },
      listen: { description: 'Listen to a conversation in a café or restaurant.', audioLabel: 'Listen: Ordering food', tasks: ['What did they order?', 'Note the prices.', 'True or false.'] },
      grammarRule: { title: 'Quantifiers: a lot of, some, any, a few', lines: ['a lot of + plural/uncountable', 'some (affirmative), any (negative/questions), a few (countable)'], example: 'I had some pasta. There weren\'t any tables free.' },
      grammarExercises: { description: 'Complete with a quantifier.', exercises: [{ sentence: 'There are _____ apples in the fridge.', placeholder: 'a few / a lot of / any' }, { sentence: 'We don\'t have _____ milk.', placeholder: 'some / any / a few' }, { sentence: 'She ate _____ bread.', placeholder: 'a lot of / a few' }] },
      writing: { description: 'Write a short dialogue: ordering a meal in a restaurant.', placeholder: 'Waiter: ... Customer: ...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise quantifiers.', 'Write your favourite meal and 3 ingredients.', 'Listen to the audio again.'] }
    }
  ],
  b1: [
    {
      id: 1,
      title: 'Work life',
      read: {
        title: 'Job interview',
        text: 'Emma has an interview for a marketing job. She has five years of experience. She is good at teamwork and she speaks two languages. The interviewer asks about her strengths and why she wants to change jobs. Emma says she is looking for new challenges.',
        questions: ['What job is Emma applying for?', 'What experience does she have?', 'What are her strengths?', 'Why does she want to change jobs?']
      },
      speaking: { description: 'Role-play a job interview. One is interviewer, one is candidate.', audioLabel: 'Play audio: Job interview', recordLabel: 'Record your answers' },
      listen: { description: 'Listen to an interview and note key points.', audioLabel: 'Listen: Career talk', tasks: ['What are the main points?', 'What advice is given?', 'Summarise in 2–3 sentences.'] },
      grammarRule: { title: 'Present perfect for experience', lines: ['Have/has + past participle', 'I have worked here for 5 years. She has never been to Japan.'], example: 'Have you ever led a team? I have applied for three jobs.' },
      grammarExercises: { description: 'Use present perfect or past simple.', exercises: [{ sentence: 'She _____ (work) here since 2020.', placeholder: 'has worked' }, { sentence: '_____ you _____ (have) an interview last week?', placeholder: 'Did ... have' }, { sentence: 'I _____ (never be) to a job fair.', placeholder: 'have never been' }] },
      writing: { description: 'Write a short cover letter or email applying for a job.', placeholder: 'Dear... I am writing to apply...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise present perfect vs past simple.', 'Write your CV summary (5 bullet points).', 'Prepare 3 interview questions.'] }
    },
    {
      id: 2,
      title: 'Opinions',
      read: {
        title: 'Social media',
        text: 'Many people think that social media is useful for staying in touch. Others believe it wastes time and can be bad for mental health. In my opinion, it depends how you use it. I try to limit my screen time and I don\'t read comments that make me angry.',
        questions: ['What are the two views mentioned?', 'What is the writer\'s opinion?', 'What does the writer do to stay healthy?', 'Do you agree?'] 
      },
      speaking: { description: 'Give your opinion on a topic: social media, work from home, or learning online.', audioLabel: 'Play audio: Opinion phrases', recordLabel: 'Record your opinion' },
      listen: { description: 'Listen to a short discussion or podcast clip.', audioLabel: 'Listen: Debate clip', tasks: ['What is each speaker\'s view?', 'Note useful phrases.', 'Do you agree? Why?'] },
      grammarRule: { title: 'Linking words for opinions', lines: ['In my opinion, I think, I believe, I agree/disagree', 'However, On the other hand, Although'], example: 'In my opinion, it is useful. However, we should be careful.' },
      grammarExercises: { description: 'Complete with a linking word.', exercises: [{ sentence: '_____ I think it\'s a good idea.', placeholder: 'In my opinion / However' }, { sentence: 'I like it. _____, it is too expensive.', placeholder: 'However / I think' }, { sentence: '_____ she is right, I don\'t agree.', placeholder: 'Although / So' }] },
      writing: { description: 'Write a short paragraph giving your opinion on one topic (80–100 words).', placeholder: 'In my opinion...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn 5 opinion phrases.', 'Write another opinion paragraph.', 'Listen to a short podcast and note opinions.'] }
    },
    {
      id: 3,
      title: 'Media',
      read: {
        title: 'News and fake news',
        text: 'It is important to check where news comes from. Some websites spread false information. Reliable sources include well-known newspapers and official channels. Before you share a story, read it carefully and check the date. Ask yourself: who wrote this and why?',
        questions: ['Why is it important to check the source?', 'What are reliable sources?', 'What should you do before sharing?', 'What two questions does the writer suggest?']
      },
      speaking: { description: 'Discuss: How do you get your news? How do you check if something is true?', audioLabel: 'Play audio: News discussion', recordLabel: 'Record your view' },
      listen: { description: 'Listen to a news report or short clip.', audioLabel: 'Listen: News report', tasks: ['What is the main story?', 'What facts are given?', 'What is the tone?'] },
      grammarRule: { title: 'Passive voice (present and past)', lines: ['Present: am/is/are + past participle (is written)', 'Past: was/were + past participle (was published)'], example: 'The article was written yesterday. News is often shared online.' },
      grammarExercises: { description: 'Rewrite in the passive.', exercises: [{ sentence: 'They publish the news every day. → The news _____', placeholder: 'is published every day' }, { sentence: 'Someone wrote this last week. → This _____', placeholder: 'was written last week' }, { sentence: 'People share a lot of fake news. → A lot of fake news _____', placeholder: 'is shared' }] },
      writing: { description: 'Write a short news-style paragraph (real or imaginary) using passive where suitable.', placeholder: 'A new study was published...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise passive forms.', 'Find one reliable and one unreliable headline; compare.', 'Write 3 passive sentences about the news.'] }
    },
    {
      id: 4,
      title: 'Health and lifestyle',
      read: {
        title: 'Staying healthy',
        text: 'Doctors recommend at least thirty minutes of exercise a day. Eating plenty of fruit and vegetables and drinking enough water can improve your energy. Many people find that reducing screen time before bed helps them sleep better. Small changes can make a big difference.',
        questions: ['What do doctors recommend?', 'What can improve your energy?', 'What helps some people sleep better?', 'What is the main message?']
      },
      speaking: { description: 'Discuss your habits: exercise, diet, sleep. Give one tip for staying healthy.', audioLabel: 'Play audio: Health tips', recordLabel: 'Record your tips' },
      listen: { description: 'Listen to a short talk about healthy habits.', audioLabel: 'Listen: Wellness podcast', tasks: ['What three tips are mentioned?', 'What statistics are given?', 'Summarise in one sentence.'] },
      grammarRule: { title: 'Modals for advice and recommendation', lines: ['should / ought to / had better + base verb', 'You should rest. We had better leave soon.'], example: 'You ought to see a doctor. They had better not skip breakfast.' },
      grammarExercises: { description: 'Complete with should, ought to, or had better.', exercises: [{ sentence: 'You _____ see a doctor if it gets worse.', placeholder: 'should / ought to' }, { sentence: 'We _____ leave now or we\'ll be late.', placeholder: 'had better' }, { sentence: 'She _____ to drink more water.', placeholder: 'ought' }] },
      writing: { description: 'Write 5–6 tips for a healthy lifestyle (80–100 words).', placeholder: 'To stay healthy, you should...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise modals of advice.', 'Write a short paragraph about your own habits.', 'Listen to the podcast again.'] }
    }
  ],
  b2: [
    {
      id: 1,
      title: 'Formal writing',
      read: {
        title: 'Formal email',
        text: 'Dear Mr Smith, I am writing to enquire about the training programme advertised on your website. I would be grateful if you could send me further details regarding the dates and fees. I look forward to hearing from you. Yours sincerely, Jane Brown.',
        questions: ['What is Jane writing about?', 'What does she want to know?', 'What phrase does she use to close?', 'Is the tone formal or informal?']
      },
      speaking: { description: 'Deliver a short formal request (e.g. asking for information) as if on the phone.', audioLabel: 'Play audio: Formal request', recordLabel: 'Record your request' },
      listen: { description: 'Listen to a formal voicemail or announcement.', audioLabel: 'Listen: Office message', tasks: ['Note the main request or information.', 'Identify formal phrases.', 'Summarise in one sentence.'] },
      grammarRule: { title: 'Formal register and fixed phrases', lines: ['I am writing to... / I would be grateful if... / I look forward to...', 'Avoid contractions; use full forms (I would, do not).'], example: 'I would like to inform you that... Please do not hesitate to contact me.' },
      grammarExercises: { description: 'Rewrite in formal style.', exercises: [{ sentence: 'I want to ask about... → I _____', placeholder: 'would like to enquire about' }, { sentence: 'Tell me soon. → I _____', placeholder: 'look forward to hearing from you' }, { sentence: 'Can you send it? → I would be grateful _____', placeholder: 'if you could send it' }] },
      writing: { description: 'Write a formal email (enquiry or request) in 80–100 words.', placeholder: 'Dear... I am writing to...' },
      homework: { description: 'Complete before the next lesson.', items: ['Learn 5 formal email phrases.', 'Write a formal reply to an enquiry.', 'Compare formal vs informal sentences.'] }
    },
    {
      id: 2,
      title: 'Debates',
      read: {
        title: 'For and against',
        text: 'Some argue that university should be free for everyone. Supporters say it would give everyone the same opportunities. Opponents say the state cannot afford it and that students would value it less. A compromise might be to offer more scholarships and lower fees for certain subjects.',
        questions: ['What is the topic?', 'What do supporters say?', 'What do opponents say?', 'What compromise is suggested?']
      },
      speaking: { description: 'Take one side of a debate (e.g. free transport / homework in schools) and give 3 arguments.', audioLabel: 'Play audio: Debate structure', recordLabel: 'Record your argument' },
      listen: { description: 'Listen to a short debate or discussion.', audioLabel: 'Listen: Panel discussion', tasks: ['Identify each speaker\'s position.', 'Note the main arguments.', 'What conclusion is reached?'] },
      grammarRule: { title: 'Complex sentences and concession', lines: ['Although/Even though + clause, main clause', 'Despite/In spite of + noun/-ing, main clause'], example: 'Although it is expensive, it is worth it. Despite the cost, many people support it.' },
      grammarExercises: { description: 'Join the sentences using although or despite.', exercises: [{ sentence: 'It is difficult. Many people try. → _____', placeholder: 'Although it is difficult, many...' }, { sentence: 'There are risks. They continued. → Despite _____', placeholder: 'the risks, they continued' }, { sentence: 'He disagreed. He stayed polite. → _____', placeholder: 'Although he disagreed, he stayed polite' }] },
      writing: { description: 'Write a short for-and-against paragraph on one topic (100–120 words).', placeholder: 'On the one hand... On the other hand...' },
      homework: { description: 'Complete before the next lesson.', items: ['Practise although/despite in 3 sentences.', 'Prepare a 1-minute argument for next time.', 'Watch a short debate and note phrases.'] }
    },
    {
      id: 3,
      title: 'Culture',
      read: {
        title: 'Cultural differences',
        text: 'When doing business abroad, small details matter. In some cultures it is rude to refuse food or drink. In others, being late is unacceptable. Eye contact and personal space vary. Doing a little research and asking local colleagues for advice can prevent misunderstandings and show respect.',
        questions: ['What does the writer say about small details?', 'Give two examples of cultural differences.', 'What can prevent misunderstandings?', 'Why is it useful to ask local colleagues?']
      },
      speaking: { description: 'Discuss a cultural custom you know (yours or another country). Compare with your partner.', audioLabel: 'Play audio: Cultural tips', recordLabel: 'Record your example' },
      listen: { description: 'Listen to someone describing customs or etiquette.', audioLabel: 'Listen: Doing business abroad', tasks: ['What tips are given?', 'What mistakes are mentioned?', 'Summarise the advice.'] },
      grammarRule: { title: 'Reported speech (statements and questions)', lines: ['Statements: He said (that) he was busy. She told me (that)...', 'Questions: He asked where I lived. She asked if I could come.'], example: 'She said she would call back. He asked what time the meeting was.' },
      grammarExercises: { description: 'Convert to reported speech.', exercises: [{ sentence: '"I am busy." → He said _____', placeholder: '(that) he was busy' }, { sentence: '"Where do you live?" → She asked _____', placeholder: 'where I lived' }, { sentence: '"Can you send the report?" → He asked _____', placeholder: 'if I could send the report' }] },
      writing: { description: 'Write a short guide (5–6 tips) for visitors to your country or workplace.', placeholder: 'When you visit... It is important to...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise reported speech (backshift).', 'Write 3 reported statements from a recent conversation.', 'Research one custom from another country and write 2 sentences.'] }
    },
    {
      id: 4,
      title: 'Academic writing',
      read: {
        title: 'Essay structure',
        text: 'A good essay has a clear introduction that states the main idea, body paragraphs that develop arguments with evidence, and a conclusion that summarises the points and gives a final view. Each paragraph should focus on one main idea. Linking words help the reader follow your argument.',
        questions: ['What are the three main parts of an essay?', 'What should each paragraph do?', 'What is the role of linking words?', 'What does the conclusion do?']
      },
      speaking: { description: 'Present the main idea of an essay topic in 1–2 minutes.', audioLabel: 'Play audio: Essay introduction', recordLabel: 'Record your introduction' },
      listen: { description: 'Listen to a short academic talk or lecture excerpt.', audioLabel: 'Listen: Lecture excerpt', tasks: ['Identify the main claim.', 'Note two supporting points.', 'Summarise in 2–3 sentences.'] },
      grammarRule: { title: 'Complex sentences: relative clauses', lines: ['Defining: The book that I read was good.', 'Non-defining: My brother, who lives abroad, visited last year.'], example: 'The study which was published last year shows... Students, who often work part-time, need support.' },
      grammarExercises: { description: 'Combine the sentences using a relative clause.', exercises: [{ sentence: 'The report _____ (publish) yesterday is important. → The report _____', placeholder: 'which was published' }, { sentence: 'She mentioned a author. I had never heard of him. → She mentioned an author _____', placeholder: 'who/whom I had never heard of' }, { sentence: 'The data, _____ was collected in 2023, shows growth.', placeholder: 'which' }] },
      writing: { description: 'Write an essay introduction (80–100 words) on a given topic.', placeholder: 'The topic of ... has become increasingly important...' },
      homework: { description: 'Complete before the next lesson.', items: ['Revise defining vs non-defining relative clauses.', 'Write one body paragraph with a relative clause.', 'Read a short essay and identify its structure.'] }
    }
  ]
};
