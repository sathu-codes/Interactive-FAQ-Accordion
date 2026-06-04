const main_containet = document.getElementById("main-container")


for(let i=1; i<=5; i++){
    const New_Set = document.createElement("div");

    New_Set.id = `set_${i}`;
    New_Set.className = 'set';
    

    main_containet.append(New_Set);
}

const Questions_list = [
    "What is the difference between Heap memory and Stack memory allocation?",
    "Why does pointer arithmetic work natively in C++ but not in high-level languages like Python or JavaScript?",
    "How do Ryzen 7 processors leverage cache architecture to optimize complex compilation tasks?",
    "What makes an agentic security engine different from traditional signature-based firewall systems?",
    "Why is a Python-based script faster to write for web scraping or log auditing than a low-level language?"
]

const Answers_list = [
    "The stack is structured as a fixed-size, sequential LIFO (Last In, First Out) frame system managed automatically by the CPU, resulting in ultra-fast access times for local variables. The heap is a massive, unstructured pool of memory used for dynamic allocations at runtime, requiring manual pointer tracking or automated garbage collection to prevent memory leaks.",
    "C++ compiles directly down to machine code, giving the developer raw control over direct physical memory addresses in RAM. High-level languages run inside abstraction environments (like Python's virtual machine or JavaScript's V8 engine), which hide physical memory layouts behind safe reference pointers to prevent memory corruption and crash hazards.",
    "Ryzen 7 processors use high-speed multi-layered on-die memory storage arrays (L1, L2, and L3 Cache). By storing frequently accessed instructions and data chunks extremely close to the execution cores, the CPU minimizes the latency of fetching instructions from the system RAM, drastically speeding up loop operations and heavy code compilation blocks.",
    "Signature-based security systems look for known, pre-defined patterns of malicious code, making them useless against brand-new exploits. Agentic security engines use isolated AI models to dynamically observe operational behavior, reason through anomalous execution vectors in real-time, and deploy mitigation tasks autonomously like an active system administrator.",
    "Python abstracts away micro-management tasks like manual memory allocation, data type definitions, and direct socket bindings. It provides high-level native libraries (like requests or os) that allow a developer to execute data extraction and operating system management tasks in a few clear lines, trading raw execution performance for maximum developer speed."
]

for(let i=1; i<=5; i++){
    const New_Questions = document.createElement("div");
    const New_Answers = document.createElement("div");

    New_Questions.id=`Questions_${i}`;
    New_Answers.id = `Answers_${i}`;

    New_Answers.className= `Answers hidden`;
    New_Questions.className= `Questions`;

    
    const New_container = document.getElementById(`set_${i}`);
    New_container.append(New_Questions);
    New_container.append(New_Answers);
}

for(let a=1; a<=5 ; a++){
    const QuestionsText = document.createElement("p");
    const AnswersText = document.createElement("p");

    const Question_image = document.createElement("img");
    const Answers_image = document.createElement("img");

    Question_image.src = "images/down.png";
    Answers_image.src = "images/L_arrow.png"

    Question_image.className = `down_arrow`;
    Answers_image.className = `L_arrow`;

    QuestionsText.className =  `questionsText`;
    AnswersText.className = 'AnswerText';

    QuestionsText.innerText= Questions_list[a-1];
    AnswersText.innerText = Answers_list[a-1]

    const QuestionsContainer = document.getElementById(`Questions_${a}`);
    const AnswersContainer = document.getElementById(`Answers_${a}`);

    QuestionsContainer.append(QuestionsText);
    AnswersContainer.append(AnswersText);

    QuestionsContainer.append(Question_image);
    AnswersContainer.append(Answers_image)
}

for(let k=1;k<=5;k++){
    const Questions = document.getElementById(`Questions_${k}`);
    const Answers = document.getElementById(`Answers_${k}`);


            Questions.addEventListener("click",()=>{
                for(let i=1; i<=5 ; i++){
                    if(i===k){
                        Answers.classList.toggle("hidden");
                    }
                    else{
                        const Answers_hidden = document.getElementById(`Answers_${i}`);
                        Answers_hidden.className =`Answers hidden`;
                    }
                }
            })
}
