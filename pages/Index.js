let Index = {
	name:"Index",
	mounted(){
		this.loadSaveGame()
	},
	methods:{
		loadSaveGame(){

		},
		toGameCasual(){
			this.$router.push({name:"game",params:{mode:"casual"}})
		},
		toGameExpert(){
			this.$router.push({name:"game",params:{mode:"expert"}})
		},
		toLeaderboad(){
			this.$router.push({ name: "leaderboard", params: {mode:"casual" }})
		}
	},
	template:`
		<div class="container">
			<div class="indexContent">
				<p class="text-center">🧠</p>
				<h2 class="text-center">QUIZ CHALLENGE</h2>
				<div class="indexbtn">
					<button @click="toGameCasual" style="width: 100%;" class="btn btn-success">
						<h5>Casual Mode</h5>
						<p class="d-inline">10 questions</p>
					</button>
					<button @click="toGameExpert" style="width: 100%;" class="btn btn-danger">
						<h5>Expert Mode</h5>
						<p class="d-inline">20 questions</p>
					</button>
					<button @click="toLeaderboad" style="width: 100%;" class="btn btn-primary">
						<h5>Leaderboard</h5>
					</button>
				</div>
			</div>
		</div>
	`
}
export default Index