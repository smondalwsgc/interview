class CreateTransactions < ActiveRecord::Migration[8.1]
  def change
    create_table :transactions do |t|
      t.string :description
      t.decimal :amount
      t.string :category
      t.integer :status, default: 0

      t.timestamps
    end
  end
end
