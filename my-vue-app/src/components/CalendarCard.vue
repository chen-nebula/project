<template>
	<section class="glass-card calendar-card calendar-outer">
		<div class="calendar-header day-head">
			<h4>{{ formattedDate }}</h4>
		</div>
		<div class="calendar-grid ">
			<span
				v-for="day in ['日','一','二','三','四','五','六']"
				:key="day"
				class="day-head"
			>
				{{ day }}
			</span>
			<!-- 填充前面的空白天数 -->
			<span v-for="blank in firstDayOffset" :key="'blank-' + blank"></span>
			
			<span
				v-for="n in daysInMonth"
				:key="n"
				:class="{ 'active-day': n === currentDay }"
			>
				{{ n }}
			</span>
		</div>
	</section>
</template>

<script setup>
import { ref } from 'vue'

const now = new Date()
const year = now.getFullYear()
const month = now.getMonth() + 1
const currentDay = now.getDate()
const dayOfWeek = now.getDay() // 0: 日, 1: 一, ...

const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
const formattedDate = ref(`${year}/${month}/${currentDay} ${weekdays[dayOfWeek]}`)

// 计算当月第一天是星期几，用来填充前面的空白块
const firstDayOffset = new Date(year, month - 1, 1).getDay()

// 获取当月总天数
const daysInMonth = new Date(year, month, 0).getDate()
</script>

<style scoped>
.calendar-grid {
	display: grid;
	grid-template-columns: repeat(7, 1fr);
	gap: 8px;
	text-align: center;
	font-size: 0.9rem;
	margin-top: 30px;
	margin-left: 10px;
	margin-right: 10px;
}

.calendar-card{
flex-direction: column;

}

.calendar-header {
	text-align: left; /* 标题居中 */
	margin-left: 20px;
    width: 150px;
	height: 10px;
}

.day-head {
	color: #888;
	font-size: 0.8rem;
}

.active-day {
	background: #3eb595;
	color: #fff;
	border-radius: 50%;
	width: 24px;
	height: 24px;
	line-height: 24px;
	margin: 0 auto;
}

.calendar-card {
  left: 690px;
  top: 170px;
  width: 270px;
  height: 300px;
  align-items: start;
}

</style>
