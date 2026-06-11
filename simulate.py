import random

NUM_MATCHES = 200000

player_match_wins = 0
ai_match_wins = 0
match_ties = 0

player_round_wins_total = 0
ai_round_wins_total = 0

for _ in range(NUM_MATCHES):
    player_round_wins = 0
    ai_round_wins = 0
    for _ in range(3):
        player_choice = random.choice([1,2,3])
        ai_choice = random.choice([1,2,3])
        if player_choice == ai_choice:
            pass
        elif (player_choice == 1 and ai_choice == 3) or (player_choice == 2 and ai_choice == 1) or (player_choice == 3 and ai_choice == 2):
            player_round_wins += 1
        else:
            ai_round_wins += 1
    player_round_wins_total += player_round_wins
    ai_round_wins_total += ai_round_wins
    if player_round_wins > ai_round_wins:
        player_match_wins += 1
    elif ai_round_wins > player_round_wins:
        ai_match_wins += 1
    else:
        match_ties += 1

print(f"Matches: {NUM_MATCHES}")
print(f"Player match wins: {player_match_wins} ({player_match_wins/NUM_MATCHES:.4%})")
print(f"AI match wins: {ai_match_wins} ({ai_match_wins/NUM_MATCHES:.4%})")
print(f"Match ties: {match_ties} ({match_ties/NUM_MATCHES:.4%})")
print()
print(f"Total player round wins: {player_round_wins_total}")
print(f"Total AI round wins: {ai_round_wins_total}")
print(f"Average player round wins per match: {player_round_wins_total/NUM_MATCHES:.4f}")
print(f"Average AI round wins per match: {ai_round_wins_total/NUM_MATCHES:.4f}")
