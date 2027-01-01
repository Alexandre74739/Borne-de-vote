#include <Arduino.h>

const byte NB_CANDIDATS = 3;
const byte LEDS[NB_CANDIDATS] = {8, 2, 7};
const byte BOUTONS[NB_CANDIDATS] = {3, 4, 5};

const unsigned long DUREE_VOTE = 5000;

void allumerToutes()
{
  for (byte i = 0; i < NB_CANDIDATS; i++)
  {
    digitalWrite(LEDS[i], HIGH);
  }
}

void voter(byte choix)
{
  Serial.print("VOTE:");
  Serial.println(choix + 1);

  for (byte i = 0; i < NB_CANDIDATS; i++)
  {
    if (i != choix)
    {
      digitalWrite(LEDS[i], LOW);
    }
  }

  delay(DUREE_VOTE);

  for (byte i = 0; i < NB_CANDIDATS; i++)
  {
    while (digitalRead(BOUTONS[i]) == LOW)
    {
    }
  }
  delay(50);

  while (Serial.available() > 0)
  {
    Serial.read();
  }

  allumerToutes();
}

void setup()
{
  Serial.begin(9600);

  for (byte i = 0; i < NB_CANDIDATS; i++)
  {
    pinMode(LEDS[i], OUTPUT);
    pinMode(BOUTONS[i], INPUT_PULLUP);
  }

  allumerToutes();
}

void loop()
{
  for (byte i = 0; i < NB_CANDIDATS; i++)
  {
    if (digitalRead(BOUTONS[i]) == LOW)
    {
      voter(i);
      return;
    }
  }

  if (Serial.available() > 0)
  {
    char recu = Serial.read();
    if (recu >= '1' && recu <= '3')
    {
      voter(recu - '1');
    }
  }
}
