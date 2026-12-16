#!/usr/bin/env python3
"""
Script per correggere il colore giallastro del collo della camicia
Rende il collo più bianco eliminando le tinte gialle
"""

from PIL import Image, ImageEnhance
import numpy as np
import os
from datetime import datetime

def fix_yellow_collar(image_path, output_path=None):
    """
    Corregge il colore giallastro del collo della camicia
    """
    # Carica l'immagine
    img = Image.open(image_path)
    img_array = np.array(img, dtype=np.float32)
    
    # Converti RGB a HSV manualmente per rilevare gialli
    # Normalizza RGB 0-1
    rgb_normalized = img_array / 255.0
    
    # Calcola HSV
    r, g, b = rgb_normalized[:,:,0], rgb_normalized[:,:,1], rgb_normalized[:,:,2]
    
    max_rgb = np.maximum(np.maximum(r, g), b)
    min_rgb = np.minimum(np.minimum(r, g), b)
    delta = max_rgb - min_rgb
    
    # Value
    v = max_rgb
    
    # Saturation
    s = np.zeros_like(v)
    mask = max_rgb != 0
    s[mask] = delta[mask] / max_rgb[mask]
    
    # Hue
    h = np.zeros_like(v)
    
    # Rossi e gialli (30-70 degrees = angolo da 30 a 70)
    # Richiami per rilevare zone gialle/sporche
    delta_zero = delta == 0
    h[delta_zero] = 0
    
    # Calcola hue in gradi (0-360)
    hue_calc = np.zeros_like(v)
    
    # Quando R è massimo
    mask_r = (max_rgb == r) & (delta != 0)
    hue_calc[mask_r] = 60 * (((g[mask_r] - b[mask_r]) / delta[mask_r]) % 6)
    
    # Quando G è massimo
    mask_g = (max_rgb == g) & (delta != 0)
    hue_calc[mask_g] = 60 * (((b[mask_g] - r[mask_g]) / delta[mask_g]) + 2)
    
    # Quando B è massimo
    mask_b = (max_rgb == b) & (delta != 0)
    hue_calc[mask_b] = 60 * (((r[mask_b] - g[mask_b]) / delta[mask_b]) + 4)
    
    # Normalizza hue 0-360
    hue_calc = np.where(hue_calc < 0, hue_calc + 360, hue_calc)
    
    # Rileva zone gialle/beige (hue 30-70)
    # e zone arancioni (hue 0-30) che possono essere gialle
    yellow_mask = ((hue_calc >= 15) & (hue_calc <= 70)) & (s > 0.1) & (s < 0.7)
    
    # Applica correzione: aumenta luminosità e riduci saturazione per il collo
    img_array_corrected = img_array.copy()
    
    if yellow_mask.any():
        # Per i pixel gialli: aumenta luminosità MOLTO e riduci il giallo MOLTO
        # Aumenta il verde e il blu, riduci il rosso
        
        # Amplifica molto di più la luminosità
        for c in range(3):
            img_array_corrected[:,:,c][yellow_mask] = img_array[:,:,c][yellow_mask] * 1.35
        
        # Riduce MOLTO la componente rossa (che causa il giallo)
        img_array_corrected[:,:,0][yellow_mask] = img_array_corrected[:,:,0][yellow_mask] * 0.70
        
        # Aumenta MOLTO il blu per controbilanciare il giallo
        img_array_corrected[:,:,2][yellow_mask] = np.minimum(img_array_corrected[:,:,2][yellow_mask] * 1.4, 255)
        
        # Aumenta MOLTO il verde
        img_array_corrected[:,:,1][yellow_mask] = np.minimum(img_array_corrected[:,:,1][yellow_mask] * 1.25, 255)
    
    # Clipa i valori a 0-255
    img_array_corrected = np.clip(img_array_corrected, 0, 255).astype(np.uint8)
    
    # Crea l'immagine corretta
    corrected_img = Image.fromarray(img_array_corrected)
    
    # Salva il file
    if output_path is None:
        # Crea backup e sovrascrivi l'originale
        backup_path = image_path.replace('.jpg', f'_backup_{datetime.now().strftime("%Y%m%d_%H%M%S")}.jpg')
        if os.path.exists(image_path):
            os.rename(image_path, backup_path)
            print(f"✓ Backup salvato: {backup_path}")
        output_path = image_path
    
    corrected_img.save(output_path, quality=95)
    print(f"✓ Immagine corretta salvata: {output_path}")
    
    return corrected_img

if __name__ == "__main__":
    image_path = r"news/passagio stecca lignano/1000037836.jpg"
    fix_yellow_collar(image_path)
    print("✓ Correzione completata!")
