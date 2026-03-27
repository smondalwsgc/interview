# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

category = ["food", "transport", "utilities", "entertainment","health"]

10.times.each do |i|
  amount = i* 10
  status = i%2
  select_category = category[i%5]
  Transaction.create(description: "This is first #{category[i]}", amount: 10, category: select_category, status: status)
  Transaction.create(description: "This is first transaction", amount: 22, category: select_category, status: status)
end