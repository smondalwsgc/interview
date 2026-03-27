class Transaction < ApplicationRecord

  enum :status, [ :settled, :pending ], default: :pending
end
