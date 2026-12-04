<script setup>
import { onBeforeUnmount, onMounted } from "vue";
import * as echarts from "echarts";
import { getEmployeeStatistics } from "@/data/store";

let jobChart;
let genderChart;

onMounted(() => {
  const statistics = getEmployeeStatistics();
  jobChart = echarts.init(document.getElementById("container1"));
  genderChart = echarts.init(document.getElementById("container2"));
  initJobChart(
    statistics.jobs.map((item) => item.name),
    statistics.jobs.map((item) => item.value)
  );
  initGenderChart(statistics.genders);
  window.addEventListener("resize", resizeCharts);
});

const initJobChart = (jobList, dataList) => {
  jobChart.setOption({
    title: {
      text: "员工职位统计",
      subText: "",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    tooltip: {},
    xAxis: {
      data: jobList,
    },
    yAxis: {},
    series: [
      {
        name: "人数",
        type: "bar",
        data: dataList,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
            { offset: 0, color: "#ffbf61" },
            { offset: 1, color: "#dd5f85" },
          ]),
        },
      },
    ],
  });
};

const initGenderChart = (genderDataList) => {
  genderChart.setOption({
    title: {
      text: "员工性别统计",
      subText: "",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      top: "10%",
      left: "center",
    },
    series: [
      {
        name: "性别",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        top: "5%",
        itemStyle: {
          borderRadius: 5,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: "bold",
          },
        },
        data: genderDataList,
      },
    ],
  });
};

const resizeCharts = () => {
  jobChart?.resize();
  genderChart?.resize();
};

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeCharts);
  jobChart?.dispose();
  genderChart?.dispose();
});
</script>

<template>
  <div class="report-container" id="container1"></div>
  <div class="report-container" id="container2"></div>
</template>

<style scoped>
.report-container {
  float: left;
  width: 49%;
  height: min(540px, 72vh);
  min-height: 340px;
  margin-left: 5px;
}

#container1 {
  border-right: 1px dashed #ccc;
}

@media (max-width: 760px) {
  .report-container {
    float: none;
    width: 100%;
    height: 380px;
    margin: 0 0 16px;
  }

  #container1 {
    border-right: 0;
  }
}
</style>
