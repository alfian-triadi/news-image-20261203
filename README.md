# The World in One Day — Thursday, 3 December 2026

Entry for the make.fun bounty
[news-image-20261203](https://make.fun/c/news-image-20261203):
"Sum up 3 December's world news in one image".

## The image

A newspaper front page drawn for this bounty (1024×1024 PNG, well under
the 1 MiB cap). The masthead names the day — **Thursday, 3 December
2026** — and six cards sum up the day's news as first reported on
3 December 2026 (in some time zone), across regions and beats:

1. **Gulf of Oman** — EU forces board a Russian shadow-fleet tanker,
   the first such boarding.
2. **Washington** — Witkoff & Kushner brief the US Senate on the
   Russia–Ukraine peace talks, for the first time.
3. **India** — the Lok Sabha passes the Delimitation Bill: 850 seats
   and a 33% women's quota.
4. **California** — Los Angeles warned of life-threatening flash floods
   as a powerful winter storm arrives.
5. **Washington** — Chuck Schumer survives a leadership challenge and
   is re-elected Senate Democratic leader.
6. **Tennis** — Jannik Sinner to have knee surgery; the Australian Open
   is in doubt.

The footer adds: Brent crude topping $96, the deadlocked UN
secretary-general race, and a Myanmar bus crash that killed 24.

The big stories of 1 December (the deaths of Warren Buffett and Michael
Caine, Kim Jong Un's arrival in Beijing) are deliberately **not** the
lead: they happened and were reported on 1 December, not 3 December.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` byte for byte. No network access, no randomness:
two runs write identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
