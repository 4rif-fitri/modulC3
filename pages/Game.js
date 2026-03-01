let Game = {
	name:"Game",
	data(){
		return{
			questions:[
				{
					question: "What does HTML stand for?",
					choices: [
						"Hyper Text Markup Language",
						"High Tech Modern Language",
						"Hyper Transfer Markup Language",
						"Home Tool Markup Language"
					],
					answer: 0
				},
				{
					question: "Which CSS property controls text size?",
					choices: [
						"font-style",
						"text-size",
						"font-size",
						"text-style"
					],
					answer: 2
				},
				{
					question: "Which symbol is used for JavaScript comments?",
					choices: [
						"//",
						"<!-- -->",
						"#",
						"**"
					],
					answer: 0
				},
				{
					question: "Which company developed JavaScript?",
					choices: [
						"Microsoft",
						"Netscape",
						"Google",
						"Oracle"
					],
					answer: 1
				},
				{
					question: "Which HTML tag is used to link CSS?",
					choices: [
						"<css>",
						"<style>",
						"<link>",
						"<script>"
					],
					answer: 2
				},
				{
					question: "Which method converts object to JSON?",
					choices: [
						"JSON.parse()",
						"JSON.stringify()",
						"JSON.convert()",
						"JSON.toString()"
					],
					answer: 1
				},
				{
					question: "Which keyword declares variable in JavaScript?",
					choices: [
						"int",
						"var",
						"string",
						"define"
					],
					answer: 1
				},
				{
					question: "Which operator means strict equality?",
					choices: [
						"=",
						"==",
						"===",
						"!="
					],
					answer: 2
				},
				{
					question: "Which storage persists after browser closes?",
					choices: [
						"sessionStorage",
						"localStorage",
						"memoryStorage",
						"tempStorage"
					],
					answer: 1
				},
				{
					question: "Which Vue directive is used for loop?",
					choices: [
						"v-if",
						"v-bind",
						"v-for",
						"v-on"
					],
					answer: 2
				},
				{
					question: "Which Vue directive binds attribute?",
					choices: [
						"v-model",
						"v-bind",
						"v-if",
						"v-for"
					],
					answer: 1
				},
				{
					question: "Which function runs when component loads?",
					choices: [
						"created()",
						"mounted()",
						"start()",
						"init()"
					],
					answer: 1
				},
				{
					question: "Which symbol is used for arrow function?",
					choices: [
						"=>",
						"->",
						"::",
						"==>"
					],
					answer: 0
				},
				{
					question: "Which HTML tag creates button?",
					choices: [
						"<btn>",
						"<button>",
						"<input-button>",
						"<click>"
					],
					answer: 1
				},
				{
					question: "Which event occurs when button clicked?",
					choices: [
						"onhover",
						"onchange",
						"onclick",
						"onmouse"
					],
					answer: 2
				},
				{
					question: "Which CSS makes flex layout?",
					choices: [
						"display:block",
						"display:flex",
						"display:inline",
						"display:grid"
					],
					answer: 1
				},
				{
					question: "Which method adds item to array?",
					choices: [
						"add()",
						"push()",
						"append()",
						"insert()"
					],
					answer: 1
				},
				{
					question: "Which method removes last array item?",
					choices: [
						"remove()",
						"pop()",
						"delete()",
						"shift()"
					],
					answer: 1
				},
				{
					question: "Which Vue directive handles events?",
					choices: [
						"v-bind",
						"v-on",
						"v-if",
						"v-for"
					],
					answer: 1
				},
				{
					question: "Which symbol accesses object property?",
					choices: [
						".",
						"#",
						"@",
						"$"
					],
					answer: 0
				}
			],
			mode: this.$route.params.mode == "casual" ? "Casual" : "Expert",
			countCurrentQuestion:0,
			totalQuestion: this.$route.params.mode == "casual" ? 10 : 20,
			countScore:0,
			isPick: false,
			isPause:false,
			isComplete:false,
			isBar:false,
			idTimer: null,
			saat:0,
			minit:0,
			time:0,
			playerName: "",
		}
	},
	created(){
		window.addEventListener("beforeunload",this.loadSaveGame)
	},
	beforeDestroy(){
		window.removeEventListener("beforeunload", this.loadSaveGame)
	},
	methods:{
		timerr(){
			return setInterval(() => {
				this.autoSave()
				this.saat++
				this.time++
				if (this.saat == 60){
					this.minit++
					this.saat = 0
				}
			}, 1000);
		},
		delay(time) { return new Promise(resolve =>  setTimeout(resolve, time)) },
		
		autoSave(){
			localStorage.setItem("saveData", JSON.stringify({
				"mode":this.mode,
				"countCurrentQuestion":this.countCurrentQuestion,
				"totalQuestion":this.totalQuestion,
				"countScore":this.countScore,
				"saat":this.saat,
				"minit":this.minit,
				"time":this.time,
				"isPause": this.isPause,
				"isComplete": this.isComplete,
				"isBar": this.isBar,
			}))	
		},
		loadSaveGame(){
			let rawData = localStorage.getItem("saveData");
			if (!rawData) return; 

			let parsedData = JSON.parse(rawData);

			this.mode = parsedData.mode;
			this.countCurrentQuestion = parsedData.countCurrentQuestion;
			this.countScore = parsedData.countScore;
			this.saat = parsedData.saat;
			this.minit = parsedData.minit;
			this.time = parsedData.time;
			this.totalQuestion = parsedData.totalQuestion;
			this.isPause = parsedData.isPause
			this.isComplete = parsedData.isComplete
			this.isBar = parsedData.isBar
		},
		init(){
			this.loadSaveGame()
			this.idTimer = this.timerr()
		},
		exit(){
			clearInterval(this.idTimer)
			this.idTimer = null
			localStorage.removeItem("saveData")
			this.$router.push("/")	
		},
		pause(){
			clearInterval(this.idTimer)
			this.idTimer = null
			this.isPause = true
		},
		continuee(){
			this.idTimer = this.timerr()
			this.isPause = false
		},
		async bar(){
			this.isBar = true
			await this.delay(1000)
			this.isBar = false
		},
		btnClear(){
			document.querySelectorAll(".btnAns .btn").forEach(btn => {
				btn.classList.remove("betul")
				btn.classList.remove("salah")
			})
		},
		restart(){
			localStorage.removeItem("saveData")
			clearInterval(this.idTimer)

			this.mode = this.$route.params.mode == "casual" ? "Casual" : "Expert"
			this.countCurrentQuestion = 0
			this.totalQuestion = this.$route.params.mode == "casual" ? 10 : 20
			this.countScore = 0
			this.isPick = false
			this.idTimer = null 
			this.saat = 0
			this.minit = 0
			this.time = 0

			this.idTimer = this.timerr()

		},
		async semak(idx, e){
			if(this.isPick) return
			this.isPick = true
			this.autoSave()

			let element = e.target

			if (idx == this.theQuestion.answer){
				element.classList.add("betul")
				this.countScore++				
			}else{
				element.classList.add("salah")
				document.querySelectorAll(".btnAns .btn").forEach((btn,index) => {
					if (index == this.theQuestion.answer){
						btn.classList.add("betul")
					}
				})
			}

			await this.bar()
			this.btnClear()

			this.countCurrentQuestion++
			this.isPick = false
		},
		completed(){
			this.isComplete = true
			this.autoSave()
			clearInterval(this.idTimer)
			this.idTimer = null
		},
		submit(){
			if(this.playerName.trim() == "") alert("Name!")

			let objData = {
				mode: this.mode,
				name: this.playerName,
				formatedTime: this.formatedTime,
				score: this.countScore,
				time: this.time,
			}

			let dataPrev = JSON.parse(localStorage.getItem("saved_records")) || []
		
			dataPrev.push(objData)
			localStorage.setItem("saved_records", JSON.stringify(dataPrev))

			this.$router.push({name:"leaderboard",params:{mode:this.mode}})
		}
	},
	computed:{
		theQuestion(){
			return this.questions[this.countCurrentQuestion] || { question: '', choices: [] };
		},
		formatedTime(){
			let mm = String(this.minit).padStart(2, "0")
			let ss = String(this.saat).padStart(2, "0")
			return `${mm}:${ss}`
		}
	},
	watch:{
		countCurrentQuestion(){
			if(this.countCurrentQuestion >= this.totalQuestion){
				this.completed()
				return
			}
		}
	},
	mounted(){
		this.init()
	},
	template:`
			<div v-if="isPause" class="popupContainer" id="popupPause">
			<div class="popupContent">
				<span>⏸️</span>
				<h2>PAUSE</h2>
				<button @click="continuee" class="btn btn-secondary">Continue</button>
			</div>
		</div>

		<div v-if="isComplete" class="popupContainer" id="popupComplete">
			<div class="popupContent">
				<h2>COMPLETE</h2>
				<hr>
				<p>Great job! You've completed the quiz</p>
				<span class="status">
					<p>MODE</p>
					<p>{{ mode }}</p>
				</span>
				<span class="status">
					<p>SCOERE</p>
					<p>{{ countScore }}/{{ totalQuestion }} <span>Rank #2</span></p>
				</span>
				<span class="status">
					<p>TIME</p>
					<p>{{ formatedTime }} <span>Rank #2</span></p>
				</span>
				<input v-model="playerName" style="width: 100%;" class="input-group-text" type="text" required placeholder="Enter Name">
				<button @click="submit" style="width: 100%;margin: 0.5rem 0;" class="btn btn-success">Submit</button>
			</div>
		</div>


		<div class="container">
			<div class="gameContent" style="width: 35rem;">
				<div class="gameHeader">
					<div class="statusGame">
						<p>MODE: {{ mode }}</p>
						<p>QUESTION: {{ countCurrentQuestion+1 }}/{{ totalQuestion }}</p>
						<p>SCORE: {{ countScore }}</p>
						<p>TIME: {{ formatedTime }}</p>
					</div>
					<div class="btnGroup">
						<button @click="pause" style="width: 100%;" class="btn btn-secondary">Pause</button>
						<button @click="restart" style="width: 100%;" class="btn btn-warning">Restart</button>
						<button @click="exit" style="width: 100%;" class="btn btn-danger">Exit</button>
					</div>
				</div>
				<div class="gameFooter">
					<div v-if="isBar" id="bar"></div>
					<h1>{{ theQuestion.question }}</h1>
					<div class="btnAns">
						<button @click="semak(0,$event)" class="btn border border-1">
							<p class="letter">A</p>
							<p class="ans">{{ theQuestion.choices[0] }}</p>
						</button>
						<button @click="semak(1,$event)" class="btn border border-1">
							<p class="letter">B</p>
							<p class="ans">{{ theQuestion.choices[1] }}</p>
						</button>
						<button @click="semak(2,$event)" class="btn border border-1">
							<p class="letter">C</p>
							<p class="ans">{{ theQuestion.choices[2] }}</p>
						</button>
						<button @click="semak(3,$event)" class="btn border border-1">
							<p class="letter">D</p>
							<p class="ans">{{ theQuestion.choices[3] }}</p>
						</button>
					</div>
				</div>
			</div>
		</div>

	`
}
export default Game