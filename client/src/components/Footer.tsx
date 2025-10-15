import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">MODERN</h3>
            <p className="text-sm text-muted-foreground">
              Premium clothing for the modern lifestyle. Quality, style, and comfort in every piece.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" data-testid="link-footer-new-arrivals">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">New Arrivals</span>
                </Link>
              </li>
              <li>
                <Link href="/" data-testid="link-footer-bestsellers">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">Bestsellers</span>
                </Link>
              </li>
              <li>
                <Link href="/" data-testid="link-footer-sale">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">Sale</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" data-testid="link-footer-contact">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">Contact Us</span>
                </Link>
              </li>
              <li>
                <Link href="/" data-testid="link-footer-shipping">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">Shipping Info</span>
                </Link>
              </li>
              <li>
                <Link href="/" data-testid="link-footer-returns">
                  <span className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block">Returns</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-footer-instagram">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-footer-twitter">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-footer-facebook">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MODERN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
