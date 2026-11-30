# Övning inför lektion 11 - Lägg till en bok 📚

Se video 11.1–11.3. Utgå från `11-books-library` i `prep/lesson-11-3-end`. I videorna skapar vi författare. Nu ska ni kunna lägga till böcker.

## Skapa en bok

Lägg ett formulär på `BooksPage` med titel, författare, sidantal och utgivningsår. Använd React Hook Form som i `CreateAuthorForm` och hämta författarna till en rullista med `useAuthors`.

Kräv att alla fält är ifyllda och att sidantalet är minst 1. Skicka författarens id, sidantal och år som tal. Spara med `useCreateBook` och töm formuläret när sparandet lyckas.

**Testa:** Prova sidantalet `0` och kontrollera att boken inte sparas. Fyll sedan i ett giltigt sidantal och kolla att boken dyker upp i boklistan.

## 🌟 Extra - Testa ett gränsfall

Be AI:n föreslå ett gränsfall för bokformuläret. Använd `CreateAuthorForm.test.tsx` som mall om ni vill skriva ett automatiserat test för fallet.

## Klart?

Kör `npm run check` och ta med koden och dina frågor till livepasset.
