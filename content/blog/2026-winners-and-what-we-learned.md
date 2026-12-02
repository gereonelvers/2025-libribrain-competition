---
title: "Winners of the 2026 PNPL Competition"
date: 2026-12-02T00:00:00Z
description: "The winners of the 2026 PNPL Competition and how the standings were decided."
authors: ["PNPL Organising Team"]
tags: ["competition", "announcement", "2026", "deep-track", "broad-track", "results"]
---

The 2026 PNPL Competition has come to an end. This year, we asked teams to identify which of 50 words a person was hearing, from a recording of their brain activity (MEG). There were two tracks: Deep, with one listener and many hours of data, and Broad, with many listeners and a few minutes of data each. In this post, we're excited to finally announce the winners. Note that these rankings supersede the previously automatically released Kaggle leaderboards, as only teams whose models and code could be verified can rank in the final evaluation. We have contacted all winners by email.

<!-- PM26:winners -->

## How the prizes were decided

Each track has two rankings this year. Conditioned is the sentence task that teams were told about, and the only task represented on the final Kaggle leaderboard. Independent is ranked on single words, a much harder task that we deliberately did not announce in advance. Word timing cannot help there (see below). In both, "from brain data" is the part of a score that depends on the listener's own brain activity.

As the rules set out, each team receives prize money once, for its highest place, and the money for its other places goes to the next team in that ranking.

## Why word timing matters

Most word decoders cut a window of recording at the start of each word and let the model see all the windows of a sentence together. Neighbouring windows overlap, and the overlap shows how long each word lasted. Since short and long words are easy to tell apart, a model can learn word length in place of brain activity. Dulhan Jayalath, one of the organisers, described this in a [preprint](https://arxiv.org/abs/2609.40359) while the competition was running.

<!-- PM26:timing-explainer -->

The shortcut comes with the approach of [d'Ascoli et al. (2025)](https://www.nature.com/articles/s41467-025-65499-0), which we used as the Deep baseline, and we also released the word-onset times with the test data. Many entries used timing as a result, often without meaning to.

To separate timing from brain activity, we re-ran each verified entry with the brain recording replaced by a recording of a different sentence from the same listener, keeping the original word timing. The drop in score is the part that came from the brain. A second run also swapped the timing, which leaves what the model knows about language. Where the timing and the recording carry the same information, it counts as timing.

<!-- PM26:score-breakdown -->

In the leading Deep entries, timing accounts for 31 to 44 points and brain activity for up to 13. snute220905, peperonata and Dimitar Terziev get the most from brain data, each more than 10 points, and win the prizes for brain-conditioned decoding. Their intervals overlap, so the order between them is uncertain.

## Single words

Besides the sentences, the test files held one-second snippets of recording, cut from a separate set of sentences. Each starts at a word, and the model receives it on its own, with no word times and no neighbouring snippets. These snippets did not count on Kaggle. With nothing to time, a model can only use the brain activity in the snippet, so we use them for the Independent ranking.

<!-- PM26:single-word -->

The best entries find the right word in their top ten about three times as often as chance, and fall to near chance when given another snippet's recording.

## The Broad track

The leading Broad scores come almost entirely from timing. No verified entry decoded single words clearly above chance for individual listeners, so there are no Independent places in Broad.

All Broad listeners heard the same test sentences, and so did the Deep listener. The word-onset times identify each sentence, which makes it possible to undo the shuffling and pool predictions across listeners, or copy Deep predictions onto Broad rows. Umur Yıldız reported the second in August. Both are against the rules, so entries that do either cannot place.

## Next year

The timing shortcut and the leaks in the test data were unfortunate, and we will work hard to ensure similar issues do not happen again next year, where we'll be moving to a different task design. We look forward to sharing what comes next over the coming months.

## Thank you

We would like to thank all teams again for taking part, and especially the teams that provided their code, models and documentation for verification, which made this analysis possible. Thank you also to [Pillar VC](https://www.pillar.vc/) for once again providing the prize money. Team write-ups will be on the [papers page](/editions/2026/workshop-papers/), and certificates of participation are available [here](/editions/2026/certificates/). For questions about your entry, write to [libribrain@robots.ox.ac.uk](mailto:libribrain@robots.ox.ac.uk).

The PNPL organising team
