let Leaderboard = {
	name:"Leaderboard",
	template:`
		<div class="container">
			<div class="leaderboard">
				<h2 class="text-center">Leaderboard</h2>
				<div class="mode">
					<p class="select">Casual Mode</p>
					<p>Expertr Mode</p>
				</div>
				<hr>
				<div class="rankContainer">
					<div class="byScore">
						<h3 class="text-center">Socore Rankings</h3>
						<table class="table">
							<thead>
								<tr>
									<td>#</td>
									<td>name</td>
									<td>Score</td>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>1</td>
									<td>lorem</td>
									<td>20</td>
								</tr>
							</tbody>
						</table>
					</div>
					<div class="byTime">
						<h3 class="text-center">Time Rankings</h3>
						<table class="table">
							<thead>
								<tr>
									<td>#</td>
									<td>name</td>
									<td>Score</td>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>1</td>
									<td>lorem</td>
									<td>20</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
				<button style="width: 100%;" class="btn btn-secondary text-center">Exit</button>
			</div>
		</div>
	`
}
export default Leaderboard