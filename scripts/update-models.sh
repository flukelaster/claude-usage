#!/usr/bin/env bash

declare -a overview_urls
overview_urls=($(curl -s https://platform.claude.com/docs/en/models/overview.md | \
  grep -Eo 'https://platform.claude.com/docs/en/models/[a-z0-9.-]+/overview'
))

# upcoming loop fetches files to disk; the trap ensures we clean them up
declare -a pricing_files
trap 'rm "${pricing_files[@]}" > /dev/null 2>&1' EXIT

declare -a prices
for url in "${overview_urls[@]}"; do
  md="${url}.md"

  # extract a model key from the url
  model="${url}" # https://platform.claude.com/docs/en/models/mythos-5-1/overview
  model="${model##*models/}"   # mythos-5-1/overview
  model="${model%%/overview}"  # mythos-5-1
  model="${model//-/.}"        # mythos.5.1
  model="${model/./-}"         # mythos-5.1

  pricing_file="pricing-table.$model"
  pricing_files+=("$pricing_file") # ensure clean up will happen

  curl -s "$md" | \
    sed -n '/^### Pricing/,/^#/p' \
    > "$pricing_file"

  # Note, the `| head -1` in the upcoming data processing **throws away conditional pricing information**;
  # e.g. haiku-5.5 "Input | $0.10 / MTok for prompts up to 100,000 tokens; $0.50 / MTok for prompts over 100,000 tokens"
  # The `head -1` means that we end up picking the $0.10 price and discarding the rest.

  declare input= output= cacheWrite5m= cacheWrite1h= cacheRead=
  input="$(grep -Eo 'Input.*Tok' "$pricing_file" | grep -Eo '\$[0-9\.]+' | head -1)"
  input="${input#\$}"

  output="$(grep -Eo 'Output.*Tok' "$pricing_file" | grep -Eo '\$[0-9\.]+' | head -1)"
  output="${output#\$}"

  cacheWrite5m="$(grep -Eo '5m cache write.*Tok' "$pricing_file" | grep -Eo '\$[0-9\.]+' | head -1)"
  cacheWrite5m="${cacheWrite5m#\$}"

  cacheWrite1h="$(grep -Eo '1h cache write.*Tok' "$pricing_file" | grep -Eo '\$[0-9\.]+' | head -1)"
  cacheWrite1h="${cacheWrite1h#\$}"

  cacheRead="$(grep -Eo 'Cache read.*Tok' "$pricing_file" | grep -Eo '\$[0-9\.]+' | head -1)"
  cacheRead="${cacheRead#\$}"

  prices+=("\"$model\":{\"input\":$input,\"output\":$output,\"cacheWrite5m\":$cacheWrite5m,\"cacheWrite1h\":$cacheWrite1h,\"cacheRead\":$cacheRead}")
done

echo "{"
i=0
for p in "${prices[@]}"; do
  i=$(( i + 1 ))
  if [[ $i -ne ${#prices[@]} ]]; then
    p="$p,"
  fi

  echo "$p"
done
echo "}"
