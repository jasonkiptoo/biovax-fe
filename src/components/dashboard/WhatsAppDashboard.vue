<template>
  <div :class="layoutRootClass">
    <div class="flex-1 w-full">
      <div class="flex w-full flex-col gap-6 py-4 lg:py-6">
        <div v-if="loading" class="space-y-6">
          <div :class="sectionShell" class="overflow-hidden p-6 sm:p-8">
            <div class="h-8 w-72 animate-pulse rounded-full bg-slate-200"></div>
            <div class="mt-3 h-4 w-96 animate-pulse rounded-full bg-slate-200"></div>
            <div class="mt-6 grid gap-4 md:grid-cols-3">
              <div v-for="i in 3" :key="i" class="h-32 animate-pulse rounded-2xl bg-slate-100"></div>
            </div>
          </div>
          <div class="grid gap-6 lg:grid-cols-2">
            <div class="h-80 animate-pulse rounded-[28px] border border-slate-200 bg-slate-100"></div>
            <div class="h-80 animate-pulse rounded-[28px] border border-slate-200 bg-slate-100"></div>
          </div>
        </div>

        <div v-else class="space-y-6">
          <section :class="sectionShell" class="overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-6 sm:p-8 lg:p-10">
            <div class="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div class="max-w-3xl">
                <div class="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-sm font-medium text-sky-200">
                  <SparklesIcon class="h-4 w-4" />
                  AI Public Health Intelligence
                </div>
                <h1 class="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  BioVax Health System Intelligence Centre
                </h1>
                <p class="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  AI-powered public health intelligence, vaccine surveillance, decision support and health system coordination for Sub-Saharan Africa.
                </p>
              </div>

              <div class="w-full max-w-sm rounded-2xl border border-white/10 bg-white/10 p-5 shadow-inner shadow-black/10 backdrop-blur">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-slate-400">Current AI Status</p>
                    <p class="mt-1 text-xl font-semibold text-emerald-300">Healthy</p>
                  </div>
                  <div class="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-200">
                    Live
                  </div>
                </div>
                <div class="mt-4 space-y-2 text-sm text-slate-300">
                  <div class="flex items-center justify-between rounded-xl bg-slate-950/40 px-3 py-2">
                    <span>Knowledge Version</span>
                    <span class="font-semibold text-white">{{ intelligenceSummary?.knowledgeVersion ?? 'v4.1' }}</span>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-slate-950/40 px-3 py-2">
                    <span>Countries Connected</span>
                    <span class="font-semibold text-white">{{ intelligenceSummary?.countriesConnected ?? 0 }}</span>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-slate-950/40 px-3 py-2">
                    <span>Last Synchronization</span>
                    <span class="font-semibold text-white">{{ intelligenceSummary?.lastSynchronization ?? 'Syncing...' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p :class="sectionLabel">Query Simulator</p>
                  <h2 class="mt-2 text-xl font-semibold text-slate-900">Interactive AI Lab</h2>
                </div>
                <div class="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">
                  Live testing
                </div>
              </div>
              <div class="mt-6 grid gap-4 sm:grid-cols-2">
                <label class="block text-sm font-medium text-slate-700">
                  <span class="mb-2 block">Phone number</span>
                  <input
                    v-model="queryForm.phoneNumber"
                    type="text"
                    class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                    placeholder="+254700000000"
                    aria-label="WhatsApp phone number"
                  />
                </label>
                <label class="block text-sm font-medium text-slate-700">
                  <span class="mb-2 block">Language</span>
                  <input
                    v-model="queryForm.language"
                    type="text"
                    class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                    placeholder="en"
                    aria-label="Preferred language"
                  />
                </label>
              </div>
              <label for="health-question" class="mt-6 block text-sm font-medium text-slate-700">Vaccine or public health question</label>
              <textarea
                id="health-question"
                v-model="queryForm.question"
                rows="4"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                placeholder="Ask a question about vaccines, disease surveillance, or public health guidance..."
                aria-label="Vaccine or public health question"
              ></textarea>
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  @click="submitQuery"
                  :disabled="loading || !queryForm.question.trim()"
                  class="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <ChatBubbleLeftIcon class="h-4 w-4" />
                  <span v-if="!loading">Submit Query</span>
                  <span v-else>Loading...</span>
                </button>
                <p class="text-sm text-slate-500">Sends the request through the new WhatsApp query flow.</p>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p :class="sectionLabel">Latest Response</p>
                  <h2 class="mt-2 text-xl font-semibold text-slate-900">Explainable AI Output</h2>
                </div>
                <div class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                  {{ latestResponse?.confidence ?? 0 }}% confidence
                </div>
              </div>
              <div class="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-slate-500">Category</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">{{ latestResponse?.category ?? 'Vaccine Guidance' }}</p>
                  </div>
                  <div class="rounded-full border border-sky-200 bg-white px-3 py-1 text-sm font-medium text-sky-700">
                    {{ latestResponse?.source ?? 'WHO • Ministry Guidelines' }}
                  </div>
                </div>
                <p class="mt-4 text-sm leading-7 text-slate-600">{{ latestResponse?.response ?? 'The AI response will appear here as soon as a query is submitted.' }}</p>
                <div class="mt-4 grid gap-3 sm:grid-cols-2">
                  <div class="rounded-xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Confidence</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">{{ latestResponse?.confidence ?? 0 }}%</p>
                  </div>
                  <div class="rounded-xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Knowledge Version</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">{{ intelligenceSummary?.knowledgeVersion ?? 'v4.1' }}</p>
                  </div>
                </div>
                <p class="mt-4 text-sm text-slate-500">Reasoning Summary: {{ latestResponse?.reasoning ?? 'Cross-referenced recent surveillance signals, policies and clinician guidance.' }}</p>
              </div>

              <div class="mt-5">
                <p class="text-sm font-medium text-slate-700">Top topics</p>
                <div class="mt-3 space-y-2">
                  <div v-for="(topic, index) in topTopics.slice(0, 4)" :key="index" class="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                    <span class="text-slate-600">{{ topic?.name ?? 'Signal' }}</span>
                    <span class="font-semibold text-slate-900">{{ topic?.count ?? 0 }}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            <div
              v-for="(card, index) in kpiCards"
              :key="index"
              :class="cardShell"
              class="group p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300"
            >
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="text-sm text-slate-500">{{ card.title }}</p>
                  <p class="mt-2 text-2xl font-semibold text-slate-900">{{ card.value }}</p>
                </div>
                <div :class="card.iconWrap" class="rounded-xl p-2.5">
                  <component :is="card.icon" class="h-5 w-5" />
                </div>
              </div>
              <div class="mt-4 flex items-center justify-between text-sm">
                <span :class="card.changeClass">{{ card.change }}</span>
                <span class="text-slate-500">{{ card.meta }}</span>
              </div>
              <div class="mt-4 flex items-end gap-1">
                <div v-for="bar in card.spark" :key="bar" class="flex-1 rounded-full bg-slate-200" :style="{ height: `${bar}px` }"></div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center justify-between">
                <div>
                  <p :class="sectionLabel" class="text-sky-600">AI Situation Room</p>
                  <h2 class="mt-2 text-xl font-semibold text-slate-900">Current Risk Level</h2>
                </div>
                <div class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                  Normal
                </div>
              </div>

              <div class="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                <div class="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5">
                  <p class="text-sm font-medium text-sky-700">AI Recommendation</p>
                  <p class="mt-3 text-lg font-semibold text-slate-900">Emerging Signals</p>
                  <p class="mt-3 text-sm leading-7 text-slate-600">
                    {{ intelligenceSummary?.recommendation ?? 'Monitor HPV misinformation surges and bolster community outreach in high-risk regions.' }}
                  </p>
                  <div class="mt-5 flex flex-wrap gap-2">
                    <span v-for="(signal, index) in liveSignals" :key="index" class="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                      {{ signal }}
                    </span>
                  </div>
                </div>
                <div class="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div class="flex items-center justify-between">
                    <p class="text-sm text-slate-500">Live Status</p>
                    <span class="text-sm font-semibold text-emerald-700">{{ intelligenceSummary?.confidence ?? 0 }}% confidence</span>
                  </div>
                  <div class="mt-4 space-y-3">
                    <div v-for="item in alerts" :key="item.label" class="rounded-xl border border-slate-200 bg-white px-3 py-3">
                      <div class="flex items-center justify-between text-sm">
                        <span class="font-medium text-slate-800">{{ item.label }}</span>
                        <span :class="item.badgeClass" class="rounded-full px-2.5 py-1 text-xs font-semibold">{{ item.severity }}</span>
                      </div>
                      <p class="mt-2 text-sm text-slate-500">{{ item.detail }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <BellAlertIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Early Warning Intelligence</p>
              </div>
              <div class="mt-5 space-y-3">
                <div v-for="(warning, index) in earlyWarnings" :key="index" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-center justify-between">
                    <span :class="warning.badgeClass" class="rounded-full px-2.5 py-1 text-xs font-semibold">{{ warning.severity }}</span>
                    <span class="text-xs text-slate-500">{{ warning.timestamp }}</span>
                  </div>
                  <p class="mt-3 font-semibold text-slate-900">{{ warning.title }}</p>
                  <p class="mt-1 text-sm text-slate-500">{{ warning.region }}</p>
                  <p class="mt-2 text-sm text-slate-600">{{ warning.action }}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center justify-between">
                <div>
                  <p :class="sectionLabel" class="text-emerald-600">AI Policy Insights</p>
                  <h2 class="mt-2 text-xl font-semibold text-slate-900">Generated Recommendations</h2>
                </div>
              </div>
              <div class="mt-6 grid gap-4 md:grid-cols-2">
                <div v-for="(recommendation, index) in policyRecommendations" :key="index" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-center justify-between gap-3">
                    <p class="text-sm font-semibold text-slate-900">{{ recommendation.title }}</p>
                    <span class="rounded-full border border-sky-200 bg-white px-2.5 py-1 text-xs font-medium text-sky-700">{{ recommendation.confidence }}%</span>
                  </div>
                  <p class="mt-3 text-sm leading-6 text-slate-600">{{ recommendation.detail }}</p>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-amber-700">
                <ChartBarIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-amber-600">Disease Surveillance</p>
              </div>
              <div class="mt-5 space-y-4">
                <div v-for="disease in diseaseSeries" :key="disease.name" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-center justify-between">
                    <p class="text-sm font-semibold text-slate-900">{{ disease.name }}</p>
                    <span class="text-sm text-slate-500">{{ disease.value }}%</span>
                  </div>
                  <div class="mt-3 flex items-end gap-1">
                    <div v-for="bar in disease.bars" :key="bar" class="flex-1 rounded-full bg-gradient-to-t from-sky-500 to-emerald-400" :style="{ height: `${bar}px` }"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <BeakerIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Vaccine Intelligence</p>
              </div>
              <div class="mt-5 grid gap-3 md:grid-cols-2">
                <div v-for="item in vaccineTopics" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-lg font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-emerald-700">
                <HeartIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-emerald-600">Vaccine Hesitancy Dashboard</p>
              </div>
              <div class="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center">
                <div class="flex flex-1 items-center justify-center">
                  <div class="relative flex h-36 w-36 items-center justify-center rounded-full border-[12px] border-emerald-100 bg-white shadow-inner">
                    <div class="absolute inset-3 rounded-full border-[10px] border-emerald-500"></div>
                    <div class="text-center">
                      <p class="text-3xl font-semibold text-slate-900">{{ hesitancyIndex }}%</p>
                      <p class="text-sm text-slate-500">Index</p>
                    </div>
                  </div>
                </div>
                <div class="flex-1 space-y-3">
                  <div v-for="item in hesitancyItems" :key="item.label" class="space-y-1">
                    <div class="flex items-center justify-between text-sm">
                      <span class="text-slate-600">{{ item.label }}</span>
                      <span class="font-medium text-slate-900">{{ item.value }}%</span>
                    </div>
                    <div class="h-2 rounded-full bg-slate-200">
                      <div class="h-2 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" :style="{ width: `${item.value}%` }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section :class="sectionShell" class="p-6 sm:p-8">
            <div class="flex items-center gap-2 text-sky-700">
              <GlobeAltIcon class="h-5 w-5" />
              <p :class="sectionLabel" class="text-sky-600">Cross Country Comparison</p>
            </div>
            <div class="mt-5 overflow-x-auto">
              <table class="min-w-full text-left text-sm">
                <thead class="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th class="pb-3 font-medium">Country</th>
                    <th class="pb-3 font-medium">Conversations</th>
                    <th class="pb-3 font-medium">Resolution</th>
                    <th class="pb-3 font-medium">Confidence</th>
                    <th class="pb-3 font-medium">Languages</th>
                    <th class="pb-3 font-medium">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in countryComparison" :key="item.country" class="border-b border-slate-200 text-slate-600">
                    <td class="py-3 font-semibold text-slate-900">{{ item.country }}</td>
                    <td class="py-3">{{ item.conversations }}</td>
                    <td class="py-3">{{ item.resolution }}%</td>
                    <td class="py-3">{{ item.confidence }}%</td>
                    <td class="py-3">{{ item.languages }}</td>
                    <td class="py-3">
                      <span :class="item.badgeClass" class="rounded-full px-2.5 py-1 text-xs font-semibold">{{ item.risk }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-emerald-700">
                <MapPinIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-emerald-600">Regional Intelligence</p>
              </div>
              <div class="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div class="flex h-40 items-end gap-2 rounded-2xl bg-gradient-to-br from-sky-100 to-white p-4">
                  <div v-for="cell in regionalHeatmap" :key="cell" class="flex-1 rounded-t-xl bg-gradient-to-t from-emerald-500 to-sky-500" :style="{ height: `${cell}px` }"></div>
                </div>
                <div class="mt-4 grid gap-3 sm:grid-cols-2">
                  <div class="rounded-2xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Top regions</p>
                    <p class="mt-2 text-sm font-semibold text-slate-900">Western Kenya • Kampala • Dar es Salaam</p>
                  </div>
                  <div class="rounded-2xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Most active clinics</p>
                    <p class="mt-2 text-sm font-semibold text-slate-900">Nairobi MCH • Kawempe • Mwanza</p>
                  </div>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <UsersIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Community Engagement</p>
              </div>
              <div class="mt-6 grid gap-4 md:grid-cols-2">
                <div v-for="metric in communityMetrics" :key="metric.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ metric.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ metric.value }}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <LanguageIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Language Analytics</p>
              </div>
              <div class="mt-5 space-y-3">
                <div v-for="language in languageSeries" :key="language.name" class="space-y-1">
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-slate-600">{{ language.name }}</span>
                    <span class="font-medium text-slate-900">{{ language.value }}%</span>
                  </div>
                  <div class="h-2 rounded-full bg-slate-200">
                    <div class="h-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-500" :style="{ width: `${language.value}%` }"></div>
                  </div>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-emerald-700">
                <UserGroupIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-emerald-600">Health Worker Coordination</p>
              </div>
              <div class="mt-5 grid gap-4 sm:grid-cols-2">
                <div v-for="item in coordinationCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1fr_1fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <CpuChipIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">AI Performance</p>
              </div>
              <div class="mt-5 grid gap-4 sm:grid-cols-2">
                <div v-for="item in aiPerformanceCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-amber-700">
                <ShieldCheckIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-amber-600">Explainable AI</p>
              </div>
              <div class="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div class="flex items-center justify-between gap-3">
                  <div>
                    <p class="text-sm text-slate-500">Confidence</p>
                    <p class="mt-1 text-2xl font-semibold text-slate-900">{{ latestResponse?.confidence ?? 0 }}%</p>
                  </div>
                  <div class="rounded-full border border-sky-200 bg-white px-3 py-1 text-sm font-medium text-sky-700">
                    {{ latestResponse?.category ?? 'Vaccine Guidance' }}
                  </div>
                </div>
                <p class="mt-5 text-sm leading-7 text-slate-600">{{ latestResponse?.response ?? 'The AI response will appear here as soon as a query is submitted.' }}</p>
                <div class="mt-5 grid gap-3 md:grid-cols-2">
                  <div class="rounded-xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Evidence Sources</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">{{ latestResponse?.source ?? 'WHO • Ministry Guidelines' }}</p>
                  </div>
                  <div class="rounded-xl border border-slate-200 bg-white p-3">
                    <p class="text-sm text-slate-500">Knowledge Version</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">{{ intelligenceSummary?.knowledgeVersion ?? 'v4.1' }}</p>
                  </div>
                </div>
                <p class="mt-4 text-sm text-slate-500">Reasoning Summary: {{ latestResponse?.reasoning ?? 'Cross-referenced recent surveillance signals, national policies and clinician guidance.' }}</p>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <DocumentTextIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Knowledge Base Intelligence</p>
              </div>
              <div class="mt-5 grid gap-4 sm:grid-cols-2">
                <div v-for="item in knowledgeCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-amber-700">
                <AcademicCapIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-amber-600">Bias Audit Dashboard</p>
              </div>
              <div class="mt-5 space-y-4">
                <div v-for="item in biasCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-center justify-between text-sm">
                    <span class="font-medium text-slate-900">{{ item.label }}</span>
                    <span class="text-slate-500">{{ item.value }}%</span>
                  </div>
                  <div class="mt-3 h-2 rounded-full bg-slate-200">
                    <div class="h-2 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" :style="{ width: `${item.value}%` }"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6 xl:grid-cols-[1fr_1fr]">
            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-sky-700">
                <BuildingOffice2Icon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-sky-600">Capacity Building Dashboard</p>
              </div>
              <div class="mt-5 grid gap-4 sm:grid-cols-2">
                <div v-for="item in capacityCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>

            <div :class="sectionShell" class="p-6 sm:p-8">
              <div class="flex items-center gap-2 text-emerald-700">
                <AcademicCapIcon class="h-5 w-5" />
                <p :class="sectionLabel" class="text-emerald-600">Research Hub</p>
              </div>
              <div class="mt-5 grid gap-4 sm:grid-cols-2">
                <div v-for="item in researchCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">{{ item.label }}</p>
                  <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
                </div>
              </div>
            </div>
          </section>

          <section :class="sectionShell" class="p-6 sm:p-8">
            <div class="flex items-center gap-2 text-sky-700">
              <ArrowTrendingUpIcon class="h-5 w-5" />
              <p :class="sectionLabel" class="text-sky-600">Sustainability Dashboard</p>
            </div>
            <div class="mt-5 grid gap-4 md:grid-cols-3">
              <div v-for="item in sustainabilityCards" :key="item.label" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm text-slate-500">{{ item.label }}</p>
                <p class="mt-2 text-xl font-semibold text-slate-900">{{ item.value }}</p>
              </div>
            </div>
          </section>

          <section :class="sectionShell" class="p-6 sm:p-8">
            <div class="flex items-center gap-2 text-sky-700">
              <ArrowPathIcon class="h-5 w-5" />
              <p :class="sectionLabel" class="text-sky-600">Evidence Export</p>
            </div>
            <div class="mt-5 flex flex-wrap gap-3">
              <button v-for="action in exportActions" :key="action" type="button" class="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">
                {{ action }}
              </button>
            </div>
          </section>

          <section :class="sectionShell" class="p-6 sm:p-8">
            <div class="flex items-center gap-2 text-emerald-700">
              <ClockIcon class="h-5 w-5" />
              <p :class="sectionLabel" class="text-emerald-600">Real-Time Feed</p>
            </div>
            <div class="mt-5 space-y-3">
              <div v-for="item in realtimeFeed" :key="item.id" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p class="font-semibold text-slate-900">{{ item.citizen }} · {{ item.country }}</p>
                    <p class="mt-1 text-sm text-slate-500">{{ item.question }}</p>
                  </div>
                  <div class="flex flex-wrap gap-2 text-sm">
                    <span class="rounded-full border border-sky-200 bg-white px-2.5 py-1 text-sky-700">{{ item.confidence }}% confidence</span>
                    <span v-if="item.resolved" class="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">Resolved</span>
                    <span v-else class="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-700">Escalated</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section :class="sectionShell" class="p-6 sm:p-8">
            <div class="flex items-center gap-2 text-sky-700">
              <ChatBubbleLeftIcon class="h-5 w-5" />
              <p :class="sectionLabel" class="text-sky-600">Conversation Explorer</p>
            </div>
            <div class="mt-5 overflow-x-auto">
              <table class="min-w-full text-left text-sm">
                <thead class="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th class="pb-3 font-medium">Time</th>
                    <th class="pb-3 font-medium">Country</th>
                    <th class="pb-3 font-medium">County</th>
                    <th class="pb-3 font-medium">Language</th>
                    <th class="pb-3 font-medium">Vaccine</th>
                    <th class="pb-3 font-medium">Intent</th>
                    <th class="pb-3 font-medium">AI Confidence</th>
                    <th class="pb-3 font-medium">Sentiment</th>
                    <th class="pb-3 font-medium">Escalated</th>
                    <th class="pb-3 font-medium">Status</th>
                    <th class="pb-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(entry, index) in conversationExplorer" :key="index" class="border-b border-slate-200 text-slate-600">
                    <td class="py-3">{{ entry.time }}</td>
                    <td class="py-3">{{ entry.country }}</td>
                    <td class="py-3">{{ entry.county }}</td>
                    <td class="py-3">{{ entry.language }}</td>
                    <td class="py-3">{{ entry.vaccine }}</td>
                    <td class="py-3">{{ entry.intent }}</td>
                    <td class="py-3">{{ entry.confidence }}%</td>
                    <td class="py-3">{{ entry.sentiment }}</td>
                    <td class="py-3">
                      <span v-if="entry.escalated" class="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Yes</span>
                      <span v-else class="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">No</span>
                    </td>
                    <td class="py-3">{{ entry.status }}</td>
                    <td class="py-3">
                      <button
                        type="button"
                        @click="escalateConversation(entry)"
                        class="rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
                      >
                        Escalate
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section v-if="error" class="rounded-[28px] border border-rose-200 bg-rose-50 p-4 shadow-sm">
            <div class="flex items-center justify-between gap-3">
              <p class="text-sm text-rose-700">{{ error }}</p>
              <button type="button" @click="retryFetch" class="rounded-full border border-rose-200 bg-white px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-100">
                Retry
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useWhatsAppStore, useThemeStore } from '@/stores'
import {
  AcademicCapIcon,
  ArrowPathIcon,
  ArrowTrendingUpIcon,
  BellAlertIcon,
  BeakerIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  ChatBubbleLeftIcon,
  CheckIcon,
  ChartBarIcon,
  ClockIcon,
  CpuChipIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  GlobeAltIcon,
  HeartIcon,
  LanguageIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
  UsersIcon,
} from '@heroicons/vue/24/outline'

const whatsappStore = useWhatsAppStore()
const themeStore = useThemeStore()

const queryForm = ref({
  phoneNumber: '+254700000000',
  language: 'en',
  question: '',
})

const loading = computed(() => whatsappStore.isLoading)
const error = computed(() => whatsappStore.errorMessage)
const analytics = computed(() => whatsappStore.getAnalytics)
const currentQuery = computed(() => whatsappStore.getCurrentQuery)
const queryHistory = computed(() => whatsappStore.getQueryHistory)

const safeAnalytics = computed(() => analytics.value ?? {})
const safeCurrentQuery = computed(() => currentQuery.value ?? {})
const safeHistory = computed(() => Array.isArray(queryHistory.value) ? queryHistory.value : [])
const monthlyData = computed(() => Array.isArray(safeAnalytics.value?.monthlyTrend) ? safeAnalytics.value.monthlyTrend : [])
const topTopics = computed(() => Array.isArray(safeAnalytics.value?.topTopics) ? safeAnalytics.value.topTopics : [])

const layoutRootClass = computed(() => themeStore.isDark
  ? 'min-h-screen w-full bg-slate-950 text-slate-100'
  : 'min-h-screen w-full bg-slate-50 text-slate-900'
)
const sectionShell = computed(() => themeStore.isDark
  ? 'rounded-[28px] border border-slate-700 bg-slate-900/95 shadow-[0_14px_45px_rgba(15,23,42,0.45)] backdrop-blur'
  : 'rounded-[28px] border border-slate-200 bg-white/90 shadow-[0_14px_45px_rgba(15,23,42,0.06)] backdrop-blur'
)
const cardShell = computed(() => themeStore.isDark
  ? 'rounded-2xl border border-slate-700 bg-slate-900/95 shadow-[0_10px_30px_rgba(15,23,42,0.35)] backdrop-blur'
  : 'rounded-2xl border border-slate-200 bg-white/90 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur'
)
const sectionLabel = computed(() => themeStore.isDark
  ? 'text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400'
  : 'text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500'
)

const intelligenceSummary = computed(() => ({
  status: safeAnalytics.value?.status ?? 'Healthy',
  knowledgeVersion: safeAnalytics.value?.knowledgeVersion ?? 'v4.1',
  countriesConnected: safeAnalytics.value?.countriesConnected ?? 12,
  lastSynchronization: safeAnalytics.value?.lastSynchronization ?? '05:30 UTC',
  recommendation: safeAnalytics.value?.recommendation ?? 'Monitor HPV misinformation surges and strengthen outreach in Western Kenya.',
  confidence: safeAnalytics.value?.confidence ?? 96,
}))

const latestResponse = computed(() => ({
  category: safeCurrentQuery.value?.category ?? safeCurrentQuery.value?.intent ?? 'Vaccine Guidance',
  response: safeCurrentQuery.value?.response ?? safeCurrentQuery.value?.answer ?? safeCurrentQuery.value?.message ?? 'The latest AI response will appear here after a query is submitted.',
  confidence: safeCurrentQuery.value?.confidence ?? safeCurrentQuery.value?.score ?? 0,
  source: safeCurrentQuery.value?.source ?? safeCurrentQuery.value?.provider ?? 'WHO • Ministry Guidelines',
  reasoning: safeCurrentQuery.value?.reasoning ?? safeCurrentQuery.value?.explanation ?? 'Cross-referenced surveillance signals, policy documents and clinician guidance.',
}))

const kpiCards = computed(() => [
  { title: 'Total Conversations', value: safeAnalytics.value?.totalQueries ?? 0, change: '+18.4%', meta: 'vs last week', icon: ChatBubbleLeftIcon, iconWrap: 'bg-sky-50 text-sky-700', spark: [10, 16, 14, 18, 24, 26], changeClass: 'text-emerald-600' },
  { title: "Today's Conversations", value: safeAnalytics.value?.todayQueries ?? 0, change: '+6.2%', meta: 'live', icon: CalendarIcon, iconWrap: 'bg-emerald-50 text-emerald-700', spark: [8, 10, 12, 15, 17, 20], changeClass: 'text-emerald-600' },
  { title: 'AI Resolution Rate', value: `${safeAnalytics.value?.responseRate ?? 0}%`, change: '+4.1%', meta: 'resolved', icon: CheckIcon, iconWrap: 'bg-violet-50 text-violet-700', spark: [12, 14, 16, 18, 20, 22], changeClass: 'text-emerald-600' },
  { title: 'Average Confidence', value: `${safeAnalytics.value?.avgConfidence ?? 0}%`, change: '+2.8%', meta: 'model quality', icon: ShieldCheckIcon, iconWrap: 'bg-amber-50 text-amber-700', spark: [9, 12, 13, 15, 18, 21], changeClass: 'text-emerald-600' },
  { title: 'Average Response Time', value: `${safeAnalytics.value?.avgResponseTime ?? 0}s`, change: '-11%', meta: 'latency', icon: ClockIcon, iconWrap: 'bg-blue-50 text-blue-700', spark: [11, 13, 12, 16, 19, 18], changeClass: 'text-rose-600' },
  { title: 'Escalation Rate', value: `${safeAnalytics.value?.escalationRate ?? 0}%`, change: '-3.2%', meta: 'human review', icon: ExclamationTriangleIcon, iconWrap: 'bg-rose-50 text-rose-700', spark: [9, 10, 11, 12, 11, 10], changeClass: 'text-emerald-600' },
  { title: 'Countries Connected', value: intelligenceSummary.value?.countriesConnected ?? 0, change: '+2', meta: 'regional reach', icon: GlobeAltIcon, iconWrap: 'bg-sky-50 text-sky-700', spark: [10, 13, 14, 16, 20, 22], changeClass: 'text-emerald-600' },
  { title: 'Healthcare Facilities', value: safeAnalytics.value?.facilities ?? 0, change: '+8', meta: 'linked', icon: BuildingOffice2Icon, iconWrap: 'bg-indigo-50 text-indigo-700', spark: [8, 11, 13, 15, 16, 17], changeClass: 'text-emerald-600' },
  { title: 'Community Health Workers', value: safeAnalytics.value?.communityHealthWorkers ?? 0, change: '+14', meta: 'active', icon: UserGroupIcon, iconWrap: 'bg-emerald-50 text-emerald-700', spark: [12, 15, 16, 18, 22, 24], changeClass: 'text-emerald-600' },
  { title: 'Knowledge Articles Used', value: safeAnalytics.value?.knowledgeArticles ?? 0, change: '+21', meta: 'retrievals', icon: DocumentTextIcon, iconWrap: 'bg-fuchsia-50 text-fuchsia-700', spark: [10, 14, 15, 16, 18, 20], changeClass: 'text-emerald-600' },
  { title: 'Languages Supported', value: safeAnalytics.value?.languagesSupported ?? 0, change: '+3', meta: 'multilingual', icon: LanguageIcon, iconWrap: 'bg-cyan-50 text-cyan-700', spark: [7, 9, 10, 13, 15, 16], changeClass: 'text-emerald-600' },
  { title: 'Research Partners', value: safeAnalytics.value?.researchPartners ?? 0, change: '+1', meta: 'institutions', icon: AcademicCapIcon, iconWrap: 'bg-violet-50 text-violet-700', spark: [8, 10, 12, 13, 14, 15], changeClass: 'text-emerald-600' },
])

const liveSignals = computed(() => Array.isArray(safeAnalytics.value?.liveSignals) ? safeAnalytics.value.liveSignals : ['HPV misinformation increasing', 'Malaria inquiries stable', 'Measles concern increasing', 'Cholera watch'])
const alerts = computed(() => [
  { label: 'HPV misinformation', severity: 'Watch', detail: 'Signal intensity rose in Western Kenya.', badgeClass: 'border-amber-200 bg-amber-50 text-amber-700' },
  { label: 'Malaria inquiries', severity: 'Normal', detail: 'Volume remains within the expected range.', badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  { label: 'Measles concern', severity: 'Elevated', detail: 'Rising public concern in Northern Tanzania.', badgeClass: 'border-sky-200 bg-sky-50 text-sky-700' },
])
const earlyWarnings = computed(() => [
  { title: 'Disease spikes', severity: 'High', timestamp: '12 min ago', region: 'Western Kenya', action: 'Increase outreach and stock monitoring.', badgeClass: 'border-rose-200 bg-rose-50 text-rose-700' },
  { title: 'Adverse events', severity: 'Moderate', timestamp: '27 min ago', region: 'Kampala', action: 'Escalate to clinician review.', badgeClass: 'border-amber-200 bg-amber-50 text-amber-700' },
  { title: 'Vaccine shortage alerts', severity: 'Elevated', timestamp: '41 min ago', region: 'Dar es Salaam', action: 'Coordinate delivery with partners.', badgeClass: 'border-sky-200 bg-sky-50 text-sky-700' },
])
const policyRecommendations = computed(() => [
  { title: 'HPV uptake', confidence: 96, detail: 'Increase community outreach in Western Kenya.' },
  { title: 'Malaria support', confidence: 92, detail: 'Prioritize FAQ content for frontline workers.' },
  { title: 'Measles readiness', confidence: 89, detail: 'Deploy urgent messaging in high-concern counties.' },
  { title: 'Cholera awareness', confidence: 91, detail: 'Expand multilingual alert content across border regions.' },
])
const diseaseSeries = computed(() => [
  { name: 'Malaria', value: 84, bars: [8, 11, 13, 17, 21, 24] },
  { name: 'TB', value: 63, bars: [5, 8, 10, 12, 14, 16] },
  { name: 'COVID', value: 54, bars: [6, 7, 9, 10, 11, 12] },
  { name: 'Measles', value: 77, bars: [7, 9, 12, 14, 16, 18] },
  { name: 'HPV', value: 71, bars: [6, 8, 10, 13, 15, 17] },
  { name: 'Mpox', value: 58, bars: [4, 6, 7, 9, 10, 12] },
])
const vaccineTopics = computed(() => [
  { label: 'Most discussed vaccines', value: 'HPV • Measles • Malaria' },
  { label: 'Question types', value: 'Safety • Availability • Schedule' },
  { label: 'Safety', value: '92% of concerns addressed' },
  { label: 'Coverage', value: '81% of communities reached' },
])
const hesitancyIndex = computed(() => safeAnalytics.value?.hesitancyIndex ?? 24)
const hesitancyItems = computed(() => [
  { label: 'Acceptance', value: 72 },
  { label: 'Concern', value: 41 },
  { label: 'Fear', value: 28 },
  { label: 'Refusal', value: 14 },
])
const countryComparison = computed(() => [
  { country: 'Kenya', conversations: 1842, resolution: 92, confidence: 95, languages: 'EN • SW', risk: 'Moderate', badgeClass: 'border-sky-200 bg-sky-50 text-sky-700' },
  { country: 'Uganda', conversations: 1640, resolution: 89, confidence: 93, languages: 'EN • Lug', risk: 'Elevated', badgeClass: 'border-amber-200 bg-amber-50 text-amber-700' },
  { country: 'Tanzania', conversations: 1528, resolution: 87, confidence: 91, languages: 'EN • SW', risk: 'Normal', badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  { country: 'Rwanda', conversations: 1327, resolution: 94, confidence: 96, languages: 'EN • FR', risk: 'Moderate', badgeClass: 'border-sky-200 bg-sky-50 text-sky-700' },
  { country: 'Nigeria', conversations: 2110, resolution: 88, confidence: 90, languages: 'EN • HA', risk: 'Elevated', badgeClass: 'border-amber-200 bg-amber-50 text-amber-700' },
  { country: 'Ghana', conversations: 1264, resolution: 91, confidence: 94, languages: 'EN • TWI', risk: 'Normal', badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
])
const regionalHeatmap = computed(() => [70, 88, 74, 92, 81, 96])
const communityMetrics = computed(() => [
  { label: 'Returning citizens', value: '54.2k' },
  { label: 'New citizens', value: '12.4k' },
  { label: 'Average session', value: '6m 12s' },
  { label: 'Average messages', value: '18.4' },
])
const languageSeries = computed(() => [
  { name: 'English', value: 82 },
  { name: 'Swahili', value: 76 },
  { name: 'French', value: 41 },
  { name: 'Luganda', value: 33 },
  { name: 'Luo', value: 24 },
  { name: 'Kalenjin', value: 19 },
])
const coordinationCards = computed(() => [
  { label: 'Pending escalations', value: safeAnalytics.value?.pendingEscalations ?? 0 },
  { label: 'Resolved', value: safeAnalytics.value?.resolvedEscalations ?? 0 },
  { label: 'Online CHWs', value: safeAnalytics.value?.onlineChws ?? 0 },
  { label: 'Clinician availability', value: `${safeAnalytics.value?.clinicianAvailability ?? 0}%` },
])
const aiPerformanceCards = computed(() => [
  { label: 'Average confidence', value: `${safeAnalytics.value?.avgConfidence ?? 0}%` },
  { label: 'Knowledge coverage', value: `${safeAnalytics.value?.knowledgeCoverage ?? 0}%` },
  { label: 'Fallback responses', value: safeAnalytics.value?.fallbackResponses ?? 0 },
  { label: 'Unknown questions', value: safeAnalytics.value?.unknownQuestions ?? 0 },
  { label: 'Average tokens', value: safeAnalytics.value?.avgTokens ?? 0 },
  { label: 'Response quality', value: `${safeAnalytics.value?.responseQuality ?? 0}%` },
])
const knowledgeCards = computed(() => [
  { label: 'Articles used', value: safeAnalytics.value?.knowledgeArticles ?? 0 },
  { label: 'Most referenced', value: safeAnalytics.value?.mostReferencedTopic ?? 'HPV' },
  { label: 'Coverage', value: `${safeAnalytics.value?.knowledgeCoverage ?? 0}%` },
  { label: 'Missing topics', value: safeAnalytics.value?.missingTopics ?? 0 },
])
const biasCards = computed(() => [
  { label: 'Gender bias', value: safeAnalytics.value?.genderBias ?? 0 },
  { label: 'Language bias', value: safeAnalytics.value?.languageBias ?? 0 },
  { label: 'Regional bias', value: safeAnalytics.value?.regionalBias ?? 0 },
  { label: 'Confidence drift', value: safeAnalytics.value?.confidenceDrift ?? 0 },
  { label: 'Fairness score', value: safeAnalytics.value?.fairnessScore ?? 0 },
])
const capacityCards = computed(() => [
  { label: 'Healthcare workers trained', value: safeAnalytics.value?.workersTrained ?? 0 },
  { label: 'Facilities connected', value: safeAnalytics.value?.facilitiesConnected ?? 0 },
  { label: 'Training sessions', value: safeAnalytics.value?.trainingSessions ?? 0 },
  { label: 'Certificates', value: safeAnalytics.value?.certificates ?? 0 },
  { label: 'Digital adoption', value: `${safeAnalytics.value?.digitalAdoption ?? 0}%` },
])
const researchCards = computed(() => [
  { label: 'Research datasets', value: safeAnalytics.value?.researchDatasets ?? 0 },
  { label: 'Anonymous conversations', value: safeAnalytics.value?.anonymousConversations ?? 0 },
  { label: 'Partner universities', value: safeAnalytics.value?.partnerUniversities ?? 0 },
  { label: 'Ethics approvals', value: safeAnalytics.value?.ethicsApprovals ?? 0 },
  { label: 'Data quality', value: `${safeAnalytics.value?.dataQuality ?? 0}%` },
])
const sustainabilityCards = computed(() => [
  { label: 'Monthly cost', value: `$${safeAnalytics.value?.monthlyCost ?? 0}` },
  { label: 'AI cost per conversation', value: `$${safeAnalytics.value?.costPerConversation ?? 0}` },
  { label: 'Cloud availability', value: `${safeAnalytics.value?.cloudAvailability ?? 0}%` },
  { label: 'Offline clinics', value: safeAnalytics.value?.offlineClinics ?? 0 },
  { label: 'Open source usage', value: `${safeAnalytics.value?.openSourceUsage ?? 0}%` },
])
const exportActions = computed(() => ['Export CSV', 'Export PDF', 'Export Research Dataset', 'Export Ministry Report', 'Export WHO Report'])
const realtimeFeed = computed(() => [
  { id: 1, citizen: 'Amina', country: 'Kenya', question: 'Is the HPV vaccine safe for adolescents?', confidence: 96, resolved: true },
  { id: 2, citizen: 'James', country: 'Uganda', question: 'Where can I access malaria preventive supplies?', confidence: 92, resolved: false },
  { id: 3, citizen: 'Salma', country: 'Tanzania', question: 'What are the side effects of measles vaccines?', confidence: 94, resolved: true },
])
const conversationExplorer = computed(() => {
  const history = safeHistory.value ?? []
  return history.slice(0, 8).map((entry, index) => ({
    time: formatDate(entry?.createdAt) ?? `T${index + 1}`,
    country: entry?.country ?? 'Kenya',
    county: entry?.county ?? 'Nairobi',
    language: entry?.language ?? 'English',
    vaccine: entry?.vaccine ?? 'HPV',
    intent: entry?.intent ?? 'Vaccine guidance',
    confidence: entry?.confidence ?? 0,
    sentiment: entry?.sentiment ?? 'Neutral',
    escalated: entry?.escalated ?? false,
    status: entry?.status ?? 'Resolved',
  }))
})

const formatDate = (date) => {
  if (!date) return 'N/A'
  const result = new Date(date)
  if (Number.isNaN(result.getTime())) return 'N/A'
  return result.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const submitQuery = async () => {
  const prompt = queryForm.value?.question?.trim?.() ?? ''
  if (!prompt) return

  try {
    await whatsappStore.submitQuery({
      phoneNumber: queryForm.value.phoneNumber?.trim() || '+254700000000',
      query: prompt,
      language: queryForm.value.language?.trim() || 'en',
      question: prompt,
    })
    queryForm.value.question = ''
    await whatsappStore.fetchQueryHistory({
      phoneNumber: queryForm.value.phoneNumber?.trim() || '+254700000000',
      limit: 10,
    })
  } catch (err) {
    console.error('Failed to submit query:', err)
  }
}

const escalateConversation = async (entry) => {
  try {
    await whatsappStore.escalateMessage({
      messageId: entry?.messageId || entry?.id || entry?.conversationId || null,
      healthWorkerId: 'default-health-worker',
    })
  } catch (err) {
    console.error('Failed to escalate conversation:', err)
  }
}

const retryFetch = async () => {
  try {
    const phoneNumber = queryForm.value.phoneNumber?.trim() || '+254700000000'
    await whatsappStore.fetchAnalytics({ days: 30 })
    await whatsappStore.fetchQueryHistory({ phoneNumber, limit: 10 })
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    const phoneNumber = queryForm.value.phoneNumber?.trim() || '+254700000000'
    await Promise.all([
      whatsappStore.fetchAnalytics({ days: 30 }),
      whatsappStore.fetchQueryHistory({ phoneNumber, limit: 10 }),
    ])
  } catch (err) {
    console.error('Failed to load WhatsApp data:', err)
  }
})
</script>
