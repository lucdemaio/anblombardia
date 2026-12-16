import json

# Dati completi dei raduni 1923-2027
raduni = [
    (1, 1923, "Trieste"),
    (2, 1924, "Bologna"),
    (3, 1925, "Torino"),
    (4, 1926, "Mantova"),
    (5, 1927, "Trento"),
    (6, 1928, "Perugia"),
    (7, 1929, "Napoli"),
    (8, 1931, "Bologna"),
    (9, 1932, "Roma"),
    (10, 1934, "Milano"),
    (11, 1936, "Biella"),
    (12, 1938, "Genova"),
    # 1939-1945 Sospesi (Guerra)
    (14, 1955, "Milano"),
    (15, 1956, "Trieste"),
    (16, 1958, "Palermo"),
    (17, 1961, "Torino"),
    (18, 1963, "Roma"),
    (19, 1965, "Napoli"),
    (20, 1967, "Ravenna"),
    (21, 1970, "Roma"),
    (22, 1972, "Pescara"),
    (23, 1974, "Venezia"),
    (24, 1975, "Brescia"),
    (25, 1977, "Milano"),
    (26, 1978, "Siena"),
    (27, 1979, "Napoli"),
    (28, 1980, "Rimini"),
    (29, 1981, "Conegliano"),
    (30, 1982, "Pesaro"),
    (31, 1983, "Viareggio"),
    (32, 1984, "Bari"),
    (33, 1985, "Ancona"),
    (34, 1986, "Torino"),
    (35, 1987, "Firenze"),
    (36, 1988, "Bergamo"),
    (37, 1989, "Senigallia"),
    (38, 1990, "Asti"),
    (39, 1991, "Ascoli Piceno"),
    (40, 1992, "Brindisi"),
    (41, 1993, "Ferrara"),
    (42, 1994, "Genova"),
    (43, 1995, "Vicenza"),
    (44, 1996, "Pescara"),
    (45, 1997, "Trieste"),
    (46, 1998, "Lucca"),
    (47, 1999, "Biella"),
    (48, 2000, "La Spezia"),
    (49, 2001, "Bari"),
    (50, 2002, "Perugia"),
    (51, 2003, "Cremona"),
    (52, 2004, "Ascoli Piceno"),
    (53, 2005, "Firenze"),
    (54, 2006, "Vercelli"),
    (55, 2007, "Napoli"),
    (56, 2008, "Pordenone"),
    (57, 2009, "San Giovanni Rotondo"),
    (58, 2010, "Milano"),
    (59, 2011, "Torino"),
    (60, 2012, "Latina"),
    (61, 2013, "Salerno"),
    (62, 2014, "Asti"),
    (63, 2015, "Rimini"),
    (64, 2016, "Palermo"),
    (65, 2017, "Pescara"),
    (66, 2018, "San Donà di Piave"),
    (67, 2019, "Matera"),
    (68, 2021, "Roma"),
    (69, 2022, "Cuneo"),
    (70, 2023, "La Spezia"),
    (71, 2024, "Ascoli Piceno"),
    (72, 2025, "Marsala"),
    (73, 2026, "Lignano Sabbiadoro"),
    (74, 2027, "Vigevano"),
]

# Mappa numeri romani
roman_map = {
    1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII", 8: "VIII", 9: "IX", 10: "X",
    11: "XI", 12: "XII", 14: "XIV", 15: "XV", 16: "XVI", 17: "XVII", 18: "XVIII", 19: "XIX", 20: "XX",
    21: "XXI", 22: "XXII", 23: "XXIII", 24: "XXIV", 25: "XXV", 26: "XXVI", 27: "XXVII", 28: "XXVIII",
    29: "XXIX", 30: "XXX", 31: "XXXI", 32: "XXXII", 33: "XXXIII", 34: "XXXIV", 35: "XXXV", 36: "XXXVI",
    37: "XXXVII", 38: "XXXVIII", 39: "XXXIX", 40: "XL", 41: "XLI", 42: "XLII", 43: "XLIII", 44: "XLIV",
    45: "XLV", 46: "XLVI", 47: "XLVII", 48: "XLVIII", 49: "XLIX", 50: "L", 51: "LI", 52: "LII",
    53: "LIII", 54: "LIV", 55: "LV", 56: "LVI", 57: "LVII", 58: "LVIII", 59: "LIX", 60: "LX",
    61: "LXI", 62: "LXII", 63: "LXIII", 64: "LXIV", 65: "LXV", 66: "LXVI", 67: "LXVII", 68: "LXVIII",
    69: "LXIX", 70: "LXX", 71: "LXXI", 72: "LXXII", 73: "LXXIII", 74: "LXXIV"
}

entries = []
for idx, (num, anno, citta) in enumerate(raduni, 1):
    roman = roman_map[num]
    citta_lower = citta.lower()
    anno_str = str(anno)
    
    # Query variante 1: "dove si è svolto il raduno del [ANNO]"
    entry1 = {
        "id": f"raduno_anno_{anno}_{citta_lower.replace(' ', '_')}",
        "question": f"dove si è svolto il raduno del {anno}",
        "keywords": [anno_str, citta_lower, "raduno", roman],
        "answer": f"Il {roman}° Raduno Nazionale dei Bersaglieri si è svolto a {citta} nel {anno}.",
        "category": "raduni_storici"
    }
    entries.append(entry1)
    
    # Query variante 2: "in che anno si è svolto il raduno a [CITTÀ]"
    entry2 = {
        "id": f"raduno_citta_{anno}_{citta_lower.replace(' ', '_')}",
        "question": f"in che anno si è svolto il raduno a {citta_lower}",
        "keywords": [citta_lower, "raduno", "anno", "quale anno", anno_str, roman],
        "answer": f"Il raduno a {citta} si è svolto nel {anno}. Era il {roman}° Raduno Nazionale dei Bersaglieri.",
        "category": "raduni_storici"
    }
    entries.append(entry2)

# Genera JavaScript entries
print(f"// ========== RADUNI STORICI COMPLETI 1923-2027 ==========")
print(f"// TOTALE: {len(entries)} entries per {len(raduni)} raduni")
print()

for entry in entries:
    keywords_json = json.dumps(entry['keywords'])
    print(f'    {{ id: "{entry["id"]}", question: "{entry["question"]}", keywords: {keywords_json}, answer: "{entry["answer"]}", category: "{entry["category"]}" }},')

print()
print(f"// Fine raduni storici - {len(entries)} entries generate")
