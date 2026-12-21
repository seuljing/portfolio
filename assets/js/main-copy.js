
        Chart.defaults.color = '#475569';
        Chart.defaults.borderColor = '#e2e8f0';
        Chart.defaults.font.family = '"Noto Sans KR", "Malgun Gothic", sans-serif';

        const linePointLabelPlugin = {
            id: 'linePointLabelPlugin',
            afterDatasetsDraw(chart) {
                const { ctx, chartArea } = chart;
                chart.data.datasets.forEach((dataset, datasetIndex) => {
                    if (dataset.type !== 'line' || !dataset.pointLabels) return;
                    const meta = chart.getDatasetMeta(datasetIndex);
                    if (meta.hidden) return;
                    ctx.save();
                    ctx.font = '600 12px "Noto Sans KR", "Malgun Gothic", sans-serif';
                    ctx.fillStyle = '#0f172a';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    meta.data.forEach((point, index) => {
                        const labelText = dataset.pointLabels[index];
                        if (!labelText || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return;
                        const halfWidth = ctx.measureText(labelText).width / 2;
                        const x = Math.max(chartArea.left + halfWidth, Math.min(point.x, chartArea.right - halfWidth));
                        const y = point.y - 10 < chartArea.top + 12 ? point.y + 24 : point.y - 10;
                        ctx.fillText(labelText, x, y);
                    });
                    ctx.restore();
                });
            }
        };
        Chart.register(linePointLabelPlugin);

        const lightGrid = { color: '#e2e8f0', borderDash: [3, 3] };

        // Chart 0: Full-Funnel GDN
        new Chart(document.getElementById('chartFunnelGDN'), {
            type: 'bar',
            data: {
                labels: ['부재율 (%)', '거부율 (%)', '실예약률 (%)'],
                datasets: [
                    { label: '가격 할인 소구 랜딩 (200건+ 표본)', data: [31.79, 40.28, 20.08], backgroundColor: '#94a3b8', borderRadius: 5 },
                    { label: '남성 타깃 전용 랜딩 (100건+ 표본)', data: [12.64, 30.89, 40.79], backgroundColor: '#1e3a8a', borderRadius: 5 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: '수도권 주요 지점 GDN 실예약률과 상담 결과', color: '#0f172a', font: { size: 13 } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { beginAtZero: true, max: 50, grid: lightGrid }
                }
            }
        });

        // Chart 1: Busan Smart+ Turnaround
        new Chart(document.getElementById('chartBusanSmart'), {
            type: 'bar',
            data: {
                labels: ['8월 (수동 세팅)', '9월 (Smart+ 전환)'],
                datasets: [
                    {
                        label: '전환 볼륨 지수 (8월=100%)',
                        data: [100, 600],
                        pointLabels: ['100%', '600% (6배)'],
                        type: 'line',
                        order: 0,
                        borderColor: '#166534',
                        backgroundColor: '#166534',
                        borderWidth: 3.5,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBackgroundColor: '#166534',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'CPA 지수 (8월=100%)',
                        data: [100, 46.8],
                        order: 1,
                        backgroundColor: ['#64748b', '#1d4ed8'],
                        borderRadius: 6,
                        barPercentage: 0.52,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: '거점 지점 Smart+ 적용 결과 · CPA 53.2% 감소, 전환 볼륨 6배', color: '#0f172a', font: { size: 13 } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { type: 'linear', position: 'left', beginAtZero: true, max: 120, grid: lightGrid, title: { display: true, text: 'CPA 지수 (%)' } },
                    y1: { type: 'linear', position: 'right', beginAtZero: true, max: 720, grid: { drawOnChartArea: false }, title: { display: true, text: '전환 볼륨 지수 (%)' } }
                }
            }
        });

        // Chart 2: Bupyeong Smart+ 1:1 Control Test
        new Chart(document.getElementById('chartSmartPlus'), {
            type: 'bar',
            data: {
                labels: ['기존 수동 세팅 (TT)', 'AI 자동화 (Smart+)'],
                datasets: [
                    {
                        label: '수익률 유지 지수 (수동=100%)',
                        data: [100, 99.4],
                        pointLabels: ['100%', '99.4%'],
                        type: 'line',
                        order: 0,
                        borderColor: '#166534',
                        backgroundColor: '#166534',
                        borderWidth: 3.5,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBackgroundColor: '#166534',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    },
                    {
                        label: '주간 DB 볼륨 지수 (수동=100%)',
                        data: [100, 233],
                        order: 1,
                        backgroundColor: ['#64748b', '#1e3a8a'],
                        borderRadius: 6,
                        barPercentage: 0.52,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: '수도권 치과 지점 테스트 · 주간 DB 2.3배, 수익률 유지', color: '#0f172a', font: { size: 13 } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { type: 'linear', position: 'left', beginAtZero: true, max: 280, grid: lightGrid, title: { display: true, text: 'DB 볼륨 지수 (%)' } },
                    y1: { type: 'linear', position: 'right', beginAtZero: true, max: 130, grid: { drawOnChartArea: false }, title: { display: true, text: '수익률 지수 (%)' } }
                }
            }
        });

        // Chart 3: P&L (Indexed Spend & CPA %)
        new Chart(document.getElementById('chartPnL'), {
            type: 'bar',
            data: {
                labels: ['7월', '8월', '9월', '10월', '11월', ['12월', '중간*']],
                datasets: [
                    { label: '수익률 (%)', data: [29.27, 21.35, -0.09, 19.40, 26.92, 50.3], backgroundColor: ['#94a3b8', '#94a3b8', '#94a3b8', '#1e3a8a', '#1e3a8a', 'rgba(30,58,138,0.28)'], borderColor: ['#94a3b8', '#94a3b8', '#94a3b8', '#1e3a8a', '#1e3a8a', '#1e3a8a'], borderWidth: [0, 0, 0, 0, 0, 2], borderDash: [0, 0, 0, 0, 0, 5], borderRadius: 5 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: '2026년 월별 전체 수익률 (%)', color: '#0f172a', font: { size: 13 } },
                    legend: { display: false },
                    tooltip: { callbacks: { label: ({ parsed, dataIndex }) => dataIndex === 5 ? `12월 중간(일산점 단독, 12/01~12/20) 수익률 ${parsed.y.toFixed(1)}%` : `수익률 ${parsed.y.toFixed(2)}%` } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { min: -5, max: 55, grid: lightGrid, ticks: { callback: value => value + '%' } }
                }
            }
        });

        new Chart(document.getElementById('chartIlsanMargin'), {
            type: 'line',
            data: {
                labels: ['9월', '10월', '11월', ['12월', '중간*']],
                datasets: [{
                    type: 'line',
                    label: '수익률',
                    data: [-6.79, 10.24, 17.43, 50.3],
                    pointLabels: ['-6.79%', '10.24%', '17.43%', '50.3%'],
                    borderColor: '#047857',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: ['#047857', '#047857', '#047857', '#ffffff'],
                    pointBorderColor: ['#047857', '#047857', '#047857', '#047857'],
                    segment: { borderDash: ctx => ctx.p1DataIndex === 3 ? [5, 5] : undefined },
                    pointBorderWidth: [0, 0, 0, 3]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ({ parsed, dataIndex }) => dataIndex === 3 ? `12월 중간(일산점 단독, 12/01~12/20) 수익률 ${parsed.y.toFixed(1)}%` : parsed.y.toFixed(2) + '%' } } },
                scales: {
                    x: { offset: true, grid: { display: false } },
                    y: { min: -10, max: 60, ticks: { stepSize: 10, callback: value => value + '%' }, grid: { color: context => context.tick.value === 0 ? '#94a3b8' : '#e2e8f0' } }
                }
            }
        });

        new Chart(document.getElementById('chartBusanProfit'), {
            type: 'bar',
            data: {
                labels: ['9월', '10월', ['11월', '운영 종료']],
                datasets: [{ label: '손익', data: [-686, 79, null], backgroundColor: ['#be123c', '#047857'], borderRadius: 5, maxBarThickness: 44 }]
            },
            plugins: [{
                id: 'busanClosedPeriod',
                beforeDraw({ ctx, chartArea, scales: { x } }) {
                    const { top, bottom, right } = chartArea;
                    const left = (x.getPixelForValue(1) + x.getPixelForValue(2)) / 2;
                    ctx.save();
                    ctx.fillStyle = '#e2e8f0';
                    ctx.fillRect(left, top, right - left, bottom - top);
                    ctx.restore();
                }
            }],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ({ parsed }) => parsed.y + '만 원' } } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: '#334155', font: ({ index }) => ({ weight: index === 2 ? 'bold' : 'normal' }) } },
                    y: { min: -800, max: 200, ticks: { stepSize: 200, callback: value => value + '만' }, grid: { color: context => context.tick.value === 0 ? '#94a3b8' : '#e2e8f0' } }
                }
            }
        });

        // Chart 4: PMax (Indexed Volume % + Indexed CPA %)
        new Chart(document.getElementById('chartPmax'), {
            type: 'bar',
            data: {
                labels: ['도입 전', 'PMax 도입 후'],
                datasets: [
                    {
                        label: '전환 볼륨 지수 (도입 전=100%)',
                        data: [100, 207.6],
                        pointLabels: ['100%', '207.6% (2.1배)'],
                        type: 'line',
                        order: 0,
                        borderColor: '#166534',
                        backgroundColor: '#166534',
                        borderWidth: 3.5,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBackgroundColor: '#166534',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'CPA 지수 (도입 전=100%)',
                        data: [100, 69.3],
                        order: 1,
                        backgroundColor: ['#64748b', '#1d4ed8'],
                        borderRadius: 6,
                        barPercentage: 0.52,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: 'Google PMax 파일럿 결과 · 전환 볼륨 107.6% 증가, CPA 30.7% 감소', color: '#0f172a', font: { size: 13 } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { type: 'linear', position: 'left', beginAtZero: true, max: 120, grid: lightGrid, title: { display: true, text: 'CPA 지수 (%)' } },
                    y1: { type: 'linear', position: 'right', beginAtZero: true, max: 250, grid: { drawOnChartArea: false }, title: { display: true, text: '전환 볼륨 지수 (%)' } }
                }
            }
        });

        // Chart 5: TikTok Local Copy A/B
        new Chart(document.getElementById('chartAB'), {
            type: 'bar',
            data: {
                labels: ['변경 전 (증상 소구 문구)', '변경 후 (지역 호명 문구)'],
                datasets: [
                    { label: 'CPA 지수 (변경 전=100%)', data: [100, 44.0], backgroundColor: ['#94a3b8', '#1e3a8a'], borderRadius: 5, barPercentage: 0.5 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: 'TikTok 영상 문구 변경 A/B 테스트 · 최종 CPA 56.0% 감소', color: '#0f172a', font: { size: 13 } }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { beginAtZero: true, max: 120, grid: lightGrid }
                }
            }
        });
    